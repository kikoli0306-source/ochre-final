
export type OchreProperty = {
    label: string;
    value: string | null;
};

export type OchreItem = {
    uuid: string;
    name: string;
    latitude: number | null;
    longitude: number | null;
    properties: Array<OchreProperty>;
    imageHref: string | null;
};
