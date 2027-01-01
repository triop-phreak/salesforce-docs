---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4611a468e3bc43ff9e0c8d03c317de0c7abd96f914c7bab35d8c60d85347ef9
title: Configure Custom Field Map for Standard Cart APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configuring_custom_field_map_for_standard_cart_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configuring_custom_field_map_for_standard_cart_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1b6df46c23f65a06a0c94d29841bd92842b3913c6facfbcde80e70b87855ad0
description: You can define, configure, and activate the Standard API Fields, Field Set, which controls the fields used by the Standard Cart APIs.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure Custom Field Map for Standard Cart APIs

You can define, configure, and activate the Standard API Fields, Field Set, which controls the fields used by the Standard Cart APIs.

### Required Editions

Set up your custom field map and update it regularly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer </strong>Editions</td></tr></tbody></table>

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To Configure Custom Field Map for Standard Cart APIs: | [All CPQ Admin permissions](https://help.salesforce.com/s/articleView?id=ind.comms_t_cpq_admin_all_250846.htm&type=5&language=en_US) |

1. Remove existing mapping for any target fields under the Custom Field Map. See [Use Field Mappers to Add Custom Fields in the Cart Document](https://developer.salesforce.com/docs/industries/cme/guide/use-field-mappers-cart-document.html).
2. From Setup, find and select **Object Manager**.
3. Select the target SObject such as the **Order Item**.
4. From Object Details, select **Field Sets**.
5. Create a field set with these details:
    1. Field Label: StandardAPIFields
    2. Field Set Name: StandardAPIFields
    3. Where is this used: Standard Cart API(user-provided value)
6. On the New Field Set page, add the required Field Set properties under the In the Field Set section.
7. Go to the**Vlocity CMT Administration** tab.
8. Under the **Admin Console** select **Maintenance Jobs**.
9. Under the Maintenance Jobs find **Clear Managed Platform Cache** and click **Start**.
10. Open the **Admin Console** and select **EPC Jobs**.
11. Under the EPC Jobs find **Generate Compile Data** and click **Start**.