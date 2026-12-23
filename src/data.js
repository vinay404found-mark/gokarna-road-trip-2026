export const trip = {
  title: 'Gokarna Road Trip',
  dates: '24—28 December 2026',
  start: 'Uppal, Hyderabad',
  end: 'Uppal, Hyderabad',
  totalKm: '≈ 1,689 km',
  days: 4,
}

export const days = [
  {
    id: 'thu', date: 'THU, 24 DEC', title: 'The drive west', subtitle: 'Uppal → Hubballi',
    distance: '534 km', duration: '≈ 8 hr 44 min driving', stay: 'Overnight stay in Hubballi',
    stops: [
      { time: '1:00 PM', name: 'Depart from Uppal, Hyderabad', detail: 'Start the road trip. Fuel up and check tyres before leaving.', km: 'Start' },
      { time: 'Afternoon / evening', name: 'Highway breaks', detail: 'Plan food, fuel and rest breaks. Follow live navigation for connecting highways.', km: 'En route' },
      { time: '9:45–10:15 PM', name: 'Arrive in Hubballi', detail: 'Check in, have dinner and get proper rest before the sightseeing day.', km: '534 km total' },
    ],
  },
  {
    id: 'fri', date: 'FRI, 25 DEC', title: 'Western Ghats & Gokarna', subtitle: 'Hubballi → Yana → Vibhuthi → Mirjan → Gokarna',
    distance: '≈ 199 km', duration: '≈ 4 hr 05 min driving between stops', stay: 'Overnight stay in Gokarna',
    stops: [
      { time: '6:00 AM', name: 'Leave Hubballi', detail: 'Start early for the inland attractions.', km: '0 km' },
      { time: 'Around 8:30 AM', name: 'Yana Caves', detail: 'Explore the dramatic limestone rock formations and forest trail. Allow around 2 hours.', km: '133 km from Hubballi' },
      { time: '10:30 AM', name: 'Vibhuthi Falls', detail: 'Short transfer from Yana. Allow time for the approach and waterfall visit.', km: '2.4 km from Yana' },
      { time: 'Around 12:30 PM', name: 'Mirjan Fort', detail: 'Explore the historic fort; take lunch around this stop.', km: '43.4 km from Vibhuthi' },
      { time: '2:45–3:15 PM', name: 'Gokarna check-in', detail: 'Drive to Gokarna, check in and freshen up.', km: '20.2 km from Mirjan' },
      { time: 'Late afternoon', name: 'Mahabaleshwar Temple', detail: 'Visit the main Gokarna temple respectfully; check local timings.', km: 'Local drive' },
      { time: 'Evening', name: 'Koti Teertha & dinner', detail: 'Visit the sacred tank nearby, then rest for the beach day.', km: 'Nearby' },
    ],
  },
  {
    id: 'sat', date: 'SAT, 26 DEC', title: 'Gokarna beach day', subtitle: 'Temples → Kudle → Om → Half Moon → Paradise',
    distance: '≈ 11 km driving + ≈ 3.1 km mapped beach walk', duration: 'Flexible day; allow extra time for trails',
    stay: 'Overnight stay in Gokarna',
    stops: [
      { time: 'Early morning', name: 'Jatayu Teertha', detail: 'Viewpoint / local spiritual stop. Confirm access locally.', km: 'Local drive' },
      { time: 'Morning', name: 'Maha Ganapati Temple', detail: 'Optional temple visit close to the main temple area.', km: 'Local' },
      { time: '9:30 AM', name: 'Kudle Beach', detail: 'Start with the broad sandy beach; keep the visit relaxed.', km: '≈ 3.3 km from Jatayu area' },
      { time: '10:30 AM', name: 'Om Beach', detail: 'Continue to Om Beach. Confirm parking and beach access.', km: '≈ 1.6 km from Kudle' },
      { time: 'Late morning / afternoon', name: 'Half Moon Beach', detail: 'Reach by trail or boat if operating. Trail conditions and boat availability vary.', km: '≈ 2.1 km walking from Om' },
      { time: 'Afternoon', name: 'Paradise Beach', detail: 'Continue only if trail, daylight and sea conditions are safe. Arrange a reliable return.', km: '≈ 1.0 km walking from Half Moon' },
      { time: 'Before sunset', name: 'Return to Gokarna', detail: 'Return before dark, dinner, pack and sleep early for the long drive.', km: 'Return to stay' },
    ],
  },
  {
    id: 'sun', date: 'SUN, 27 DEC', title: 'Coastal Karnataka & the long return', subtitle: 'Gokarna → Honnavar → Apsarakonda → Murudeshwar → Jog Falls → Uppal',
    distance: '≈ 945 km', duration: '≈ 14 hr 47 min driving, excluding stops', stay: 'Return to Uppal before Monday 5:00 AM is a tight target',
    stops: [
      { time: '6:30 AM', name: 'Leave Gokarna', detail: 'Start early. Do not drive if the driver is fatigued.', km: '0 km' },
      { time: 'Around 7:25 AM', name: 'Sharavati River Bridge, Honnavar', detail: 'Quick photo stop at the NH 66 river crossing. This is not the separate hanging bridge.', km: '≈ 51.1 km from Gokarna' },
      { time: '9:00 AM', name: 'Sharavati Kandla Mangrove Boardwalk', detail: 'Visit only after confirming it is open; allow around an hour.', km: '≈ 1.8 km from bridge' },
      { time: 'Around 10:15 AM', name: 'Apsarakonda Waterfalls', detail: 'Waterfall and viewpoint. Keep the visit short to protect the return schedule.', km: '≈ 5.8 km from boardwalk' },
      { time: 'Around 11:30 AM', name: 'Murudeshwar Shiva Temple & statue', detail: 'Temple and sea views. Allow about an hour plus a quick meal.', km: '≈ 22.7 km from Apsarakonda' },
      { time: 'Around 2:30 PM', name: 'Jog Falls viewpoint', detail: 'Optional if the schedule is still safe. Do not sacrifice rest or safe driving to fit this stop.', km: '≈ 88.5 km from Murudeshwar' },
      { time: 'By 3:00 PM target', name: 'Start return to Uppal', detail: 'Jog Falls → Uppal is around 775.5 km and 11 hr 37 min mapped driving, before breaks.', km: '≈ 775.5 km' },
    ],
  },
]

export const routeStops = [
  ['Uppal, Hyderabad', 'Start'],
  ['Hubballi', 'Overnight halt'],
  ['Yana Caves', 'Nature'],
  ['Vibhuthi Falls', 'Waterfall'],
  ['Mirjan Fort', 'Heritage'],
  ['Gokarna', 'Stay'],
  ['Mahabaleshwar Temple', 'Temple'],
  ['Koti Teertha', 'Temple tank'],
  ['Jatayu Teertha', 'Viewpoint'],
  ['Kudle Beach', 'Beach'],
  ['Om Beach', 'Beach'],
  ['Half Moon Beach', 'Beach trail'],
  ['Paradise Beach', 'Beach trail'],
  ['Sharavati River Bridge, Honnavar', 'Photo stop'],
  ['Sharavati Kandla Mangrove Boardwalk', 'Nature'],
  ['Apsarakonda Waterfalls', 'Waterfall'],
  ['Murudeshwar Shiva Temple', 'Temple'],
  ['Jog Falls', 'Viewpoint'],
  ['Uppal, Hyderabad', 'Finish'],
]

export const checklistGroups = [
  { title: 'Before departure', items: ['Confirm vehicle documents, insurance and driving licence', 'Check tyres, spare tyre, brakes, lights and coolant', 'Book Hubballi and Gokarna accommodation', 'Download offline maps for the route', 'Share itinerary and live location with family'] },
  { title: 'Packing', items: ['Driving licence, RC, insurance and ID', 'Power banks, charging cables and car charger', 'Water bottles and reusable bags', 'Basic first-aid kit and personal medicines', 'Warm layer, rain protection and comfortable walking shoes', 'Torch, tissues, hand sanitiser and toiletries'] },
  { title: 'Before beach / nature visits', items: ['Check local trail and boat availability', 'Carry drinking water and sun protection', 'Avoid swimming in unsafe or isolated areas', 'Return from remote beaches before dark', 'Check waterfall access and local conditions'] },
]
