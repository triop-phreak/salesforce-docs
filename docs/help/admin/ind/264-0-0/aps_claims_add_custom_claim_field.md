---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd2fe054044e04c9d64b2013bee4ac20a51197e7934a6c912985589408125d36
title: Customize Claim Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_claims_add_custom_claim_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_claims_add_custom_claim_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ae69f1aa02eb2dc0e12e6a6d79869da385e11081a48a3ac931a017a8df95ece
description: Add a custom field to the Claim object for providers to use for claim submission on the Service Provider Portal. Decide which claim fields providers see and the order in which they appear during claim submission in the Service Provider Portal.
products:
  - Public Sector
release: "264"
---
# Customize Claim Fields

Add a custom field to the Claim object for providers to use for claim submission on the Service Provider Portal. Decide which claim fields providers see and the order in which they appear during claim submission in the Service Provider Portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Add a Custom Claim Field

1. From Setup, open **Object Manager**.
2. Select **Claim**.
3. Select **Fields & Relationships**, and then click **New**.
4. Select the **Text** field type, and then click **Next**.
5. Define the field.
    1. For Field Label, enter your new field name.
    2. For Length, enter `50`.
    3. Press **Tab** to fill the field based on the **Field Label**.
    4. Enter a description.
    5. Click **Next**.
6. On the Establish field-level security page, select **Visible** for your Experience Cloud Portal site.
7. Select **Next**.
8. On the Add to page layouts page, click **Save**.
9. From the Claim object in Object Manager, select **Field Sets**.
10. Select **Claim Wizard Fields**.
11. Move the new field to the field set, and place it in the required position.
12. Select **Save**.

## Remove or Reorder Claim Fields

1. From Setup, open **Object Manager**.
2. Select **Claim**.
3. Select **Field Sets**, and then select **Claim Wizard Fields**.
4. Add or remove fields from the field set.
5. Reorder the included fields to control how they appear in the Service Provider Portal.
6. Save the field set.

The updated fields and their order appear during claim submission in the Service Provider Portal. These changes do not affect existing claim data.

## Configure Claims for a Custom Object

1. From Setup, enter **Custom Metadata Types** in the Quick Find box and select **Custom Metadata Types**.
2. Select **Manage Records** on the Claim Wizard Entity Config label.
3. Select **Edit**.
4. Add or remove fields from the field set as needed.
5. Enter the field set that contains your agency’s custom fields.
6. Select **Save**

#### See Also

- [Create Custom Fields for Objects](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US)
- [Set Field-Level Security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US)
- [About Field Sets](https://help.salesforce.com/s/articleView?id=platform.fields_about_field_sets.htm&type=5&language=en_US)
- [Custom Field Types](https://help.salesforce.com/s/articleView?id=platform.custom_field_types.htm&type=5&language=en_US)
- [Customize Fields](https://help.salesforce.com/s/articleView?id=platform.customize_fields.htm&type=5&language=en_US)
- [Salesforce Help: Field-Level Security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US)