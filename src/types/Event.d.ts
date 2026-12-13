interface IRegency {
  id: string;
  name: string;
}

interface IEvent {
  name: string;
  slug: string;
  category: string;
  isFeatured: boolean | string;
  description: string;
  startDate: string;
  endDate: string;
  isPublished: boolean | string;
  banner: string | FileList;
  location?: {
    region: string;
    coordinates: number[];
  };
}

interface IEventForm
  extends Omit<
    IEvent,
    | "isFeatured"
    | "isPublished"
    | "isOnline"
    | "startDate"
    | "endDate"
    | "location"
  > {
  isFeatured: string;
  isPublished: string;
  isOnline: string;
  startDate: DateValue;
  endDate: DateValue;
  region: string;
  latitude: string;
  longitude: string;
}

export type { IEvent, IRegency, IEventForm };
