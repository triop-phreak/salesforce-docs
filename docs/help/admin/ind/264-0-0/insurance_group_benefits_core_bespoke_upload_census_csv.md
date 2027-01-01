---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c24fec1191ddea35ce147a1906c7ab668af38828ca3741740c1fe65d02abfd1
title: Upload a Group Census CSV
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_bespoke_upload_census_csv.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_upload_census_csv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0816f71cfdb32f78fcc4897005c6f46a5cbb3de080d72fe432625a7bf613385b
description: Create the census members and dependents for a group insurance quote by loading them from a CSV file, so that members, dependents, group classes, and override configurations are available for quote configuration.
products:
  - Insurance
release: "264"
---
# Upload a Group Census CSV

Create the census members and dependents for a group insurance quote by loading them from a CSV file, so that members, dependents, group classes, and override configurations are available for quote configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Before you start:

- Get the group's census file from the customer contact.
- Prepare the census CSV with the required member and dependent information.
- Identify the account for the census.

After you prepare the census for the group quote, upload it to the account. See [Group Census CSV for a New Group Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_census_csv.htm&release=264.0.0&type=5 "Prepare a group census CSV as the first step for setting up member benefits for a new group insurance quote.").

1. Navigate to the Census page.
2. Open the Census Lightning web component for the account.
3. Select **Upload Census**.
4. Upload the group census CSV.
5. Review the members and dependents loaded from the file.
6. Verify the member's:
    
    - First name
    - Last name
    - Birthdate
    - Gender
    - Association with Primary Member
    - Group Class
    - Email
    - Plan information
    - Override Type Configuration
7. Save the census.
8. If a member's override needs to change after the census is uploaded, update that member's override-type configuration directly on their census record. You don't need to re-upload the census file to change a single member's override-type configuration.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example

For Globex Inc., the uploaded census contains Anita Sharma, her group class, and her override configuration. After the upload, Anita appears on the census with the information needed for the quote configuration.