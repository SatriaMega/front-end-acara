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
  isPublish?: boolean | string;
  banner?: string | FileList;
  location?: {
    address?: string;
    region?: string;
    coordinates?: number[];
  };
  isOnline?: boolean | string;
}

interface IEventForm
  extends Omit<
    IEvent,
    "isFeatured" | "isPublish" | "isOnline" | "startDate" | "endDate"
  > {
  isFeatured?: string;
  isPublish?: string;
  isOnline?: string;
  startDate?: DateValue;
  endDate?: DateValue;
  address?: string;
  region?: string;
  latitude?: string;
  longitude?: string;
}

export type { IEvent, IRegency, IEventForm };
