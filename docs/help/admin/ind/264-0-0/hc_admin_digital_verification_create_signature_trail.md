---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9c8f935ad9f0fe281c8b5b6a14f2c27c724af75a78d4e1e66fc9e6dc31718e1
title: Create a Signature Trail
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_digital_verification_create_signature_trail.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_verification_create_signature_trail.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bda1e7fdcf71bdc2f440aaca6577287149d4c69ca05ec98339d8b77431b09f0
description: Create a signature trail that sets the number of required signatures and determines if designated verifiers must sign the records in a specific order. After you create the trail, configure the signature details.
products:
  - Life Sciences
release: "264"
---
# Create a Signature Trail

Create a signature trail that sets the number of required signatures and determines if designated verifiers must sign the records in a specific order. After you create the trail, configure the signature details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d173080e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d173080e66 ">To create signature trails:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d173080e66 ">
              <p>Health Cloud Advanced Therapy Orchestration permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Chain of Custody User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Digital Verification Setups**, and then click **New**.
2. Enter a name for the signature trail.
3. For the Reference Object API Name, select the object to which this trail applies.
4. For the Verification Process Type, select **Sequential** if the designated verifiers must sign in a specific order or **Parallel** if the designated verifiers don't need to sign in a specific order.
5. For the Verification Type, select the number of required signatures.
6. For Record Action Type, select **Create** to create the signature trail when the reference record is created or select **Edit** to create the signature trail when the reference record is updated.
7. Save your changes.