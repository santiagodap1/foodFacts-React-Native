export type RootStackParamList = {
  ProductSearch: undefined;
  ProductDetail: { code: string; name: string };
  ProductCompare: { codes: [string, string]; names?: [string, string] };
};
