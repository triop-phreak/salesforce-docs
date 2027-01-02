---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1abf6b7117116fcf238725327eadc6482c166510af8a36a33a9f3705a2725cfc
title: Access Client Form Factor
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-client-form-factor.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-client-form-factor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e962636e7a55a6a36ba580ca95373d0d5b4fd956d807c73061690eb976733f6c
products:
  - Salesforce Platform
---
# Access Client Form Factor

To access the form factor of the hardware the browser is running on, import the `@salesforce/client/formFactor` scoped module.

```javascript
import formFactorPropertyName from "@salesforce/client/formFactor";
```

- `formFactorPropertyName`—A name that refers to the form factor of the hardware running the browser. Possible values are:
  - `Large`—A desktop client.
  - `Medium`—A tablet client.
  - `Small`—A phone client.

Pass the form factor to the `getRecordCreateDefaults` wire adapter to get the default layout and object information for creating a record.

```javascript
import { getRecordCreateDefaults } from 'lightning/uiRecordApi';
import ACCOUNT_OBJECT from '@salesforce/schema/Account';
import FORM_FACTOR from '@salesforce/client/formFactor';

@wire(getRecordCreateDefaults, { objectApiName: ACCOUNT_OBJECT, formFactor: FORM_FACTOR})
accountDefaults;
```

**note:** You can use `@salesforce/client/formFactor` in a [TypeScript file](https://developer.salesforce.com/docs/platform/lwc/guide/ts.md). This scoped module corresponds to the `client.d.ts` type definition in the [@salesforce/lightning-types](https://www.npmjs.com/package/@salesforce/lightning-types) npm package.

**See Also**

- [@salesforce Modules](https://developer.salesforce.com/docs/platform/lwc/reference/reference-salesforce-modules.md)
- [getRecordCreateDefaults](https://developer.salesforce.com/docs/platform/lwc/reference/wire-adapters/reference-wire-adapters-create-record-values.md)
- [Configure Your Component for Different Form Factors](https://developer.salesforce.com/docs/platform/lwc/use/use-config-form-factors.md)
