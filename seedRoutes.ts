import { db } from './src/firebase/config';
import { collection, doc, setDoc } from 'firebase/firestore';

const SAMPLE_ROUTES = [
  {
    id: 'route-1',
    name: 'Bidar - Aurad (Rural Service)',
    stops: [
      { id: 'stop-1', name: 'Bidar Central', avgTravelTimeFromStart: 0 },
      { id: 'stop-2', name: 'Mangalgi', avgTravelTimeFromStart: 15 },
      { id: 'stop-3', name: 'Janwada', avgTravelTimeFromStart: 30 },
      { id: 'stop-4', name: 'Kamalnagar', avgTravelTimeFromStart: 60 },
      { id: 'stop-5', name: 'Aurad Cross', avgTravelTimeFromStart: 90 },
      { id: 'stop-6', name: 'Aurad Central', avgTravelTimeFromStart: 105 },
    ]
  },
  {
    id: 'route-2',
    name: 'Hubli - Dharwad (Village Connectivity)',
    stops: [
      { id: 'stop-1', name: 'Hubli Bus Stand', avgTravelTimeFromStart: 0 },
      { id: 'stop-2', name: 'Unkal Lake', avgTravelTimeFromStart: 10 },
      { id: 'stop-3', name: 'Bhairidevarakoppa', avgTravelTimeFromStart: 25 },
      { id: 'stop-4', name: 'Sattur Cross', avgTravelTimeFromStart: 40 },
      { id: 'stop-5', name: 'Dharwad New Bus Stand', avgTravelTimeFromStart: 60 },
    ]
  },
  {
    id: 'route-3',
    name: 'Mysuru - Chamundi Hill (Pilgrim Route)',
    stops: [
      { id: 'm1', name: 'Mysuru City Bus Stand', avgTravelTimeFromStart: 0 },
      { id: 'm2', name: 'Zoo Gate', avgTravelTimeFromStart: 8 },
      { id: 'm3', name: 'Thandavapura', avgTravelTimeFromStart: 20 },
      { id: 'm4', name: 'Hill Base', avgTravelTimeFromStart: 35 },
      { id: 'm5', name: 'Chamundi Temple', avgTravelTimeFromStart: 50 },
    ]
  }
];

export async function seedRoutes() {
  for (const route of SAMPLE_ROUTES) {
    await setDoc(doc(db, 'routes', route.id), route);
  }
}
