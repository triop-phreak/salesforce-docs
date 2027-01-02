---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: adc2020d9eb3f02815d280c1fb621de7d9b332e65feac2ee454b5a6a3ee89acb
title: APEX Configuration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/tpm-ui-customization/apex-setup.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/apex-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b9375c458ddfccc840dea89ee9d54351be286ef5eaa241b4ecfcda22a86afd4
products:
  - Consumer Goods
---

# APEX Configuration

In order to customize the `Promotion Save` process in APEX layer, you must introduce a callable APEX class as a customization hook.

In order to setup the hook, go to `Setup` → `Custom Metadata Types `→ `CGCloud Process Customization `, and add the following records:

-   Label: TPM_Promotion_Save
-   DeveloperName: TPM_Promotion_Save
-   Class: \<Your Callable APEX Class\>
-   Enabled: checked
-   Method: save

**APEX class structure**


```nolang
global class <Your Callable APEX Class> implements System.Callable {

    global Object call(String action, Map<String, Object> args) {
        // Get the TPM_Promotion instance from the arguments
        TPM_Promotion promotion = (TPM_Promotion) args.get('promotion');
        // Retrieve your custom state sent to UI
        String payload = (String) args.get('customState');
        // Read Transaction Id
        String txId = (String) args.get('txId');
        
        // Your custom logic goes here
    }
}
```

The call method is called during the `Promotion Save` Process. At this method, you can add your customizations to the process:

-   Create additional records
-   Modify TPM records

**note:** The `TPM_Promotion` instance contains an object with all the `Managed Package Promotion` data.

