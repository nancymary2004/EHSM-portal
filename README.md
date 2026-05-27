# EHSM Portal - Local SAPUI5

This project implements a local SAPUI5 Safety Engineer portal for EHSM.

## Features

- Safety Engineer login using `ZEHSM_LOGIN_NA_SRV`
- EHSM dashboard after successful login
- Incident Management table from `ZEHSM_PROJECT_CDS`
- Risk Assessment table from `ZEHSM_RISK_NA_CDS`
- Dashboard counters, status indicators, refresh, and logout

## Run Locally

Install dependencies:

```powershell
npm install
```

Start the local UI5 server:

```powershell
npm start
```

The app proxies `/sap` requests to:

```text
http://AZKTLDS5CP.kcloud.com:8000/sap
```

When the browser or SAP system asks for SAP credentials, enter your SAP user and password. Credentials are intentionally not stored in project files.

## OData Services Used

Login:

```text
/sap/opu/odata/sap/ZEHSM_LOGIN_NA_SRV/LOGINSet(UserId='00000001',Password='12345')
```

Incidents:

```text
/sap/opu/odata/sap/ZEHSM_PROJECT_CDS/ZEHSM_project
```

Risks:

```text
/sap/opu/odata/sap/ZEHSM_RISK_NA_CDS/ZEHSM_RISK_NA
```
