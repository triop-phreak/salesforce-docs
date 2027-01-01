---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 363e460be7c2303de7dc0bbf2ee225cffde34c220b05ecf2db68dbbfa9c1a6f9
title: Set Up Prefills for MCG Assessments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_prefills_mcg_assessments_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_prefills_mcg_assessments_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52390922dc1f98066a1395136ce2a4f6d10d88a1ca1162bbef1a9e763e30a308
description: Set up prefills for MCG assessments by turning on Prefill MCG Assessment Questions in Setup. Then, configure the disclosure for prefilled assessments and specify the look-back period. With assessment prefills enabled, Integrated Care Management automatically prefills a patient's newly launched MCG assessment based on the the most recent and relevant responses from previously submitted responses for the same assessment.
products:
  - Health
release: "264"
---
# Set Up Prefills for MCG Assessments

Set up prefills for MCG assessments by turning on Prefill MCG Assessment Questions in Setup. Then, configure the disclosure for prefilled assessments and specify the look-back period. With assessment prefills enabled, Integrated Care Management automatically prefills a patient's newly launched MCG assessment based on the the most recent and relevant responses from previously submitted responses for the same assessment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table>

To enable MCG assessments and care guidelines, see [MCG Integration with Integrated Care Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_mcg.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Integrated Care Management Settings, and select **Integrated Care Management Settings**.
2. Turn on **Prefill MCG Assessment Questions**.
3. In the Disclosure Question for Prefilled Assessments section, click **Configure Disclosure Question**. Then, select an assessment question with a Disclosure data type to display disclosure details and capture consent for prefilled assessments.
4. Select **Mark as required** to make it mandatory for users to capture consent before submitting a prefilled assessment.
5. In the Look-Back Period for Assessment Prefills section, click **Configure Look-Back Period**.
6. Enter a number between 1 and 720 to set as the look-back period. This number is the number of days to look back for previous assessment responses.
7. Save your changes.