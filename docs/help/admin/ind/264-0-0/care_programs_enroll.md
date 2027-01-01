---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47be003e1df8eba13798ee510264ca9beef69f2c32d43c347bb36c03a6670907
title: Enroll a Participant in a Care Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/care_programs_enroll.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.care_programs_enroll.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ba560eb94c7f05455d4486299d660cf505b8fe8f4b109165e1d9056c2c9a48c
description: It’s quick and easy to enroll someone in a care program and capture their consent to participate.
products:
  - Life Sciences
release: "264"
---
# Enroll a Participant in a Care Program

It’s quick and easy to enroll someone in a care program and capture their consent to participate.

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
      </table>

![Screenshot of completed patient consent form.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/health1_program_consent.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note You can enroll a care program enrollee in the same program only once. If you try to create a program enrollment record for an existing care program enrollee and program combination, the operation fails with this error: The selected enrollee is already associated with the program. Specify another program or enrollee and try again. This constraint also applies to bulk operations, such as when you use Data Loader to create program enrollment records for the same care program enrollee and program.

1. From the Detail page of a participant’s Person Account record, select **Enroll in Program**.
2. Select the care program from the list of available programs.
3. Click **Next**.
4. Select the products that are related to the program and click **Next**.
    
    To filter the list to see only the products you’ve selected, click **Show Selected**.
5. Select the providers associated with the product and click **Next**.
    
    If the product doesn’t have an associated provider, you can skip it and click **Next**.
6. Review the products and providers associated with the program.
    
    You can navigate to previous screens, and make changes, if necessary.
7. Click **Enroll**.
8. If the participant is present with you, have them review any related consent forms by selecting the name of the form.
9. Have the participant sign in the signature box and click **Consent** for forms that require a signature or click **Accept** for forms that are informational only.
10. Click **Finish**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note When the participant isn’t physically present, they can log into the Experience Cloud site and see which programs have forms to review and to provide consent for. The care program card indicates that there are forms to review. When the participant selects the card, the Care Program Enrollee page opens so that they can review forms and provide consent, if necessary.