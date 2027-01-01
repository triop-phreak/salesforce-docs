---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b14380dcd4197c85bb58bc81d152f621c60ec2dbfc78416113ed7a56f4e49ab0
title: Upload the Member MTA Census
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_upload_member_mta_census.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_upload_member_mta_census.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1600a32d944ae564946f621908e74c091ec31540784407dbc24ae43f081f3d82
description: Load the edited Member MTA CSV into the generated census so the requested changes become part of the adjustment data.
products:
  - Insurance
release: "264"
---
# Upload the Member MTA Census

Load the edited Member MTA CSV into the generated census so the requested changes become part of the adjustment data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Before you start:

- Prepare the updated MTA CSV.
- Verify that the required member, dependent, event, and plan information is included.

After you update the MTA CSV, upload it to the generated MTA census.

1. In Group Census, select **Upload Census**, and then select **Upload File**.
2. Select the edited MTA CSV.
3. Review the automatically mapped fields and map any columns that aren’t mapped automatically.
    
    Map the column used for group class to Group Class Name.
4. Select **Save** to start the upload.
    
    The census updates asynchronously with the mid-term adjustment details from the CSV.
5. Wait for the upload process to complete.
6. Refresh the census record and review the updated member details.
7. Verify the Event Type and Event Effective Date for the affected members.
8. Verify the resulting plan and coverage configuration.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example For Globex Inc., Suraj Sharma appears as a dependent under Anita Sharma after the upload. Anita’s record shows the Endorsement event and its effective date. Suraj’s Dental Platinum plan is automatically enrolled based on the uploaded configuration. Michael Peterson’s record shows the Termination event and termination effective date.

#### See Also

- [Prepare the Member MTA CSV](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_prepare_member_mta_csv.htm&release=264.0.0&type=5 "Add event details, member information, and the resulting plan and coverage configuration to the generated Member MTA CSV.")
- [Rate Members for the MTA](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_rate_members_for_mta.htm&release=264.0.0&type=5 "Calculate the resulting premium, tax, and fee amounts for the members on an MTA census.")