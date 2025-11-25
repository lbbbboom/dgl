/**
 * GSPL Web Components TypeScript Declarations
 * 
 * 声明 GSPL JS API v3 的 Web Components 类型
 */

declare namespace JSX {
  interface IntrinsicElements {
    'gspl-result-page': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
    'gspl-basic-search': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement> & {
      showAdvancedSearch?: string;
    }, HTMLElement>;
    'gspl-advanced-search': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
    'gspl-map': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
    'gspl-result-list': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
    'gspl-point-detail': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
    'gspl-directions': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
    'gspl-print': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
  }
}

interface GsplParams {
  countryCode?: string;
  address?: string;
  capability?: string;
  hide?: string;
  freeze?: string;
  servicePointResults?: number;
  maxDistance?: number;
  encrypt?: string;
  latitude?: number;
  longitude?: number;
  servicePointID?: string;
  idf?: string;
  weight?: number;
  dimensions?: string;
  uom?: string;
  svpStatus?: string;
  // SCMS parameters
  edd?: string;
  shipmentID?: string;
  shipmentOriginServiceAreaCode?: string;
}

interface GsplServicePoint {
  id: string;
  name: string;
  localName?: string;
  address: {
    addressLine1: string;
    addressLine2?: string;
    city: string;
    postalCode: string;
    countryCode: string;
  };
  location: {
    latitude: number;
    longitude: number;
  };
  distance?: {
    value: number;
    unit: string;
  };
  openingHours?: Array<{
    dayOfWeek: string;
    openingTime: string;
    closingTime: string;
  }>;
  capabilities?: Array<{
    code: string;
    description: string;
  }>;
  capacityStatus?: {
    status: string;
    message?: string;
  };
  contactInfo?: {
    phone?: string;
    email?: string;
  };
  promotion?: {
    active: boolean;
    message?: string;
  };
}

interface GsplSearchResponse {
  status: {
    statusCode: number;
    statusMessage: string;
  };
  searchAddress: string;
  searchLocation: {
    latitude: number;
    longitude: number;
  };
  servicePoints: GsplServicePoint[];
  messages?: Array<{
    code: string;
    message: string;
  }>;
}

interface GsplMapServicePoints {
  servicePoints: GsplServicePoint[];
  selectedServicePoint?: GsplServicePoint;
}

interface GsplGlobal {
  params: GsplParams;
  mapServicePoints?: GsplMapServicePoints;
}

declare global {
  interface Window {
    gspl: GsplGlobal;
  }
}

export {
  GsplParams,
  GsplServicePoint,
  GsplSearchResponse,
  GsplMapServicePoints,
  GsplGlobal,
};

