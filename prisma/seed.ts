import { PrismaClient, UserRole, JobUrgency, SubscriptionPlan, SubscriptionStatus } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

const CATEGORIES = [
  { name: 'Plumbing', slug: 'plumbing', description: 'Qualified plumbers for all your pipe, drain and bathroom needs.', sortOrder: 1 },
  { name: 'Electrical', slug: 'electrical', description: 'Licensed electricians for installations, repairs and Certificate of Compliance.', sortOrder: 2 },
  { name: 'Building', slug: 'building', description: 'Professional builders for construction, alterations and structural work.', sortOrder: 3 },
  { name: 'Roofing', slug: 'roofing', description: 'Roof repairs, replacements and waterproofing by experienced roofers.', sortOrder: 4 },
  { name: 'Painting', slug: 'painting', description: 'Interior and exterior painting for homes and businesses.', sortOrder: 5 },
  { name: 'Tiling', slug: 'tiling', description: 'Wall and floor tiling for bathrooms, kitchens and outdoor areas.', sortOrder: 6 },
  { name: 'Carpentry', slug: 'carpentry', description: 'Custom woodwork, furniture, decking, and general carpentry services.', sortOrder: 7 },
  { name: 'Locksmith', slug: 'locksmith', description: 'Lock installation, repairs, key cutting and emergency lockout services.', sortOrder: 8 },
  { name: 'Appliance Repairs', slug: 'appliance-repairs', description: 'Repair services for white goods, hobs, ovens and家用 appliances.', sortOrder: 9 },
  { name: 'Solar Installation', slug: 'solar-installation', description: 'Solar PV panel installation, inverters and battery backup systems.', sortOrder: 10 },
  { name: 'Security Systems', slug: 'security-systems', description: 'Alarm systems, access control, electric fencing and security gates.', sortOrder: 11 },
  { name: 'Gate Motor Repairs', slug: 'gate-motor-repairs', description: 'Gate motor installation, repairs and maintenance.', sortOrder: 12 },
  { name: 'Pest Control', slug: 'pest-control', description: 'Termite, ant, cockroach, rodent and general pest management.', sortOrder: 13 },
  { name: 'Cleaning', slug: 'cleaning', description: 'Domestic, commercial and deep cleaning services.', sortOrder: 14 },
  { name: 'Garden Services', slug: 'garden-services', description: 'Lawn care, landscaping, tree pruning and garden maintenance.', sortOrder: 15 },
  { name: 'Landscaping', slug: 'landscaping', description: 'Garden design, paving, irrigation systems and outdoor living spaces.', sortOrder: 16 },
  { name: 'Pool Maintenance', slug: 'pool-maintenance', description: 'Pool cleaning, repairs, pump maintenance and water treatment.', sortOrder: 17 },
  { name: 'Waterproofing', slug: 'waterproofing', description: 'Damp proofing, roof seals, bitumen waterproofing and tanking.', sortOrder: 18 },
  { name: 'Handyman', slug: 'handyman', description: 'General maintenance, small repairs and odd jobs around the home.', sortOrder: 19 },
  { name: 'Air Conditioning', slug: 'air-conditioning', description: 'AC installation, re-gassing, repairs and maintenance.', sortOrder: 20 },
  { name: 'Borehole Services', slug: 'borehole-services', description: 'Borehole drilling, pump installation and water treatment.', sortOrder: 21 },
  { name: 'Paving', slug: 'paving', description: 'Driveway, patio and walkway paving with brick, stone and concrete.', sortOrder: 22 },
  { name: 'Renovations', slug: 'renovations', description: 'Kitchen, bathroom and full home renovation specialists.', sortOrder: 23 },
  { name: 'Aluminium Windows & Doors', slug: 'aluminium-windows-doors', description: 'Aluminium window and door installations, replacements and repairs.', sortOrder: 24 },
  { name: 'Garage Doors', slug: 'garage-doors', description: 'Garage door installation, motors, springs and remote repairs.', sortOrder: 25 },
  { name: 'CCTV Installation', slug: 'cctv-installation', description: 'CCTV camera systems, NVR recording and remote monitoring.', sortOrder: 26 },
]

const PROVINCES = [
  'Gauteng', 'Western Cape', 'KwaZulu-Natal', 'Eastern Cape',
  'Free State', 'Limpopo', 'Mpumalanga', 'North West', 'Northern Cape'
]

const CITIES: Record<string, string[]> = {
  'Gauteng': ['Johannesburg', 'Pretoria', 'Sandton', 'Centurion', 'Midrand', 'Soweto', 'Alberton', 'Benoni', 'Kempton Park', 'Randburg'],
  'Western Cape': ['Cape Town', 'Stellenbosch', 'George', 'Paarl', 'Worcester', 'Kuils River', 'Somerset West', 'Durbanville', 'Belville', 'Mossel Bay'],
  'KwaZulu-Natal': ['Durban', 'Pietermaritzburg', 'Richards Bay', 'Newcastle', 'Ladysmith', 'Port Shepstone', 'Hillcrest', 'Umhlanga', 'Ballito', 'Westville'],
  'Eastern Cape': ['Gqeberha', 'East London', 'Makhanda', 'Queenstown', 'King William\'s Town', 'Uitenhage', 'Cradock', 'Middelburg', 'Aliwal North', 'Grahamstown'],
  'Free State': ['Bloemfontein', 'Welkom', 'Bethlehem', 'Sasolburg', 'Kroonstad', 'Odendaalsrus', 'Botshabelo', 'Virginia', 'Harrismith', 'Wesselsbron'],
  'Limpopo': ['Polokwane', 'Mokopane', 'Thabazimbi', 'Louis Trichardt', 'Musina', 'Phalaborwa', 'Tzaneen', 'Giyani', 'Lebowakgomo', 'Mookgopong'],
  'Mpumalanga': ['Mbombela', 'Witbank', 'Secunda', 'Nelspruit', 'Middleburg', 'Standerton', 'Middelburg', 'Gr一场skop', 'Blyderivierspoort', 'Sabie'],
  'North West': ['Rustenburg', 'Klerksdorp', 'Potchefstroom', 'Mahikeng', ' Brits', 'Koster', 'Lichtenburg', 'Wolmaransstad', 'Christiana', 'Bloemhof'],
  'Northern Cape': ['Kimberley', 'Upington', 'Springbok', 'De Aar', 'Victoria West', ' Calvinia', 'Sutherland', 'Postmasburg', 'Hertzogville', 'Prieska'],
}

const SUBSCRIPTION_PLANS = [
  { plan: SubscriptionPlan.FREE_TRIAL, name: 'Free Trial', priceMonthly: 0, priceYearly: 0, leadsPerMonth: 5, portfolioLimit: 3, featuredListing: false, analyticsAccess: false, reviewRequests: 3, emergencyBoost: false, priorityProfile: false },
  { plan: SubscriptionPlan.BASIC, name: 'Basic', priceMonthly: 199, priceYearly: 1990, leadsPerMonth: 20, portfolioLimit: 10, featuredListing: false, analyticsAccess: true, reviewRequests: 10, emergencyBoost: false, priorityProfile: false },
  { plan: SubscriptionPlan.PRO, name: 'Pro', priceMonthly: 399, priceYearly: 3990, leadsPerMonth: 75, portfolioLimit: 25, featuredListing: true, analyticsAccess: true, reviewRequests: 25, emergencyBoost: true, priorityProfile: true },
  { plan: SubscriptionPlan.PREMIUM, name: 'Premium', priceMonthly: 699, priceYearly: 6990, leadsPerMonth: -1, portfolioLimit: -1, featuredListing: true, analyticsAccess: true, reviewRequests: -1, emergencyBoost: true, priorityProfile: true },
]

async function main() {
  console.log('🌱 Seeding TradeCheck SA database...\n')

  // Categories
  console.log('📂 Creating categories...')
  for (const cat of CATEGORIES) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    })
  }
  console.log(`✅ ${CATEGORIES.length} categories created`)

  // Subscription Plans (stored as JSON in metadata, no separate model needed)
  console.log('📋 Subscription plans defined in app logic')
  console.log('   FREE_TRIAL | BASIC R199/pm | PRO R399/pm | PREMIUM R699/pm')

  // Test Users
  console.log('\n👤 Creating test users...')
  const password = await bcrypt.hash('Password123!', 12)

  const testUsers = [
    { email: 'testcustomer@tradecheck.co.za', firstName: 'Test', lastName: 'Customer', role: UserRole.CUSTOMER },
    { email: 'testtradesperson@tradecheck.co.za', firstName: 'Test', lastName: 'Tradesperson', role: UserRole.TRADESPERSON },
    { email: 'admin@tradecheck.co.za', firstName: 'Admin', lastName: 'User', role: UserRole.ADMIN },
    { email: 'superadmin@tradecheck.co.za', firstName: 'Super', lastName: 'Admin', role: UserRole.SUPER_ADMIN },
  ]

  for (const userData of testUsers) {
    const user = await prisma.user.upsert({
      where: { email: userData.email },
      update: {},
      create: { ...userData, passwordHash: password },
    })
    console.log(`   ✅ ${userData.role}: ${userData.email}`)

    // Create profile for tradesperson
    if (userData.role === UserRole.TRADESPERSON) {
      await prisma.tradespersonProfile.upsert({
        where: { userId: user.id },
        update: {},
        create: {
          userId: user.id,
          businessName: 'Test Trade Services',
          tagline: 'Quality work, fair prices',
          description: 'This is a test tradesperson account for development and testing purposes.',
          yearsExperience: 10,
          verificationStatus: 'APPROVED',
          isVerified: true,
          averageRating: 4.5,
          totalReviews: 12,
        },
      })
      console.log(`   ✅ TradespersonProfile created`)
    }

    // Create profile for customer
    if (userData.role === UserRole.CUSTOMER) {
      await prisma.customerProfile.upsert({
        where: { userId: user.id },
        update: {},
        create: { userId: user.id },
      })
      console.log(`   ✅ CustomerProfile created`)
    }
  }

  console.log('\n✅ Seed complete!')
  console.log('\nTest credentials:')
  console.log('  Customer:    testcustomer@tradecheck.co.za / Password123!')
  console.log('  Tradesperson: testtradesperson@tradecheck.co.za / Password123!')
  console.log('  Admin:       admin@tradecheck.co.za / Password123!')
  console.log('  Super Admin: superadmin@tradecheck.co.za / Password123!')
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
