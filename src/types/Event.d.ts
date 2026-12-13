import { DateValue } from "@internationalized/date";

interface IRegency {
  id: string;
  name: string;
}

interface IEvent {
  _id?: string;
  name?: string;
  slug?: string;
  category?: string;
  isFeatured?: boolean | string;
  description?: string;
  startDate?: string;
  endDate?: string;
  isPublished?: boolean | string;
  banner?: string | FileList;
  location?: {
    region?: string;
    coordinates?: number[];
  };
  isOnline?: boolean | string;
}

interface IEventForm
  extends Omit<
    IEvent,
    "isFeatured" | "isPublished" | "isOnline" | "startDate" | "endDate"
  > {
  isFeatured?: string;
  isPublished?: string;
  isOnline?: string;
  startDate?: DateValue;
  endDate?: DateValue;
  region?: string;
  latitude?: string;
  longitude?: string;
}

export type { IEvent, IRegency, IEventForm };
