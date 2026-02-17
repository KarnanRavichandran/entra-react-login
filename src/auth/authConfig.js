export const msalConfig = {
  auth: {
    clientId: "c116be6f-2e44-4f8c-a9c5-1622e3d12d7d",
    authority: "https://login.microsoftonline.com/411eb0d8-2f45-497d-859a-4c10d7156dee",
    redirectUri: "http://localhost:3000",
  },
};

export const loginRequest = {
  scopes: ["openid", "profile", "email"],
};
