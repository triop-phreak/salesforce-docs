---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd2a25e173b71ede6a96e1dcaf0366c3be44647f0022f50dce8c0d80f78dd165
title: Use a Form Handler to Update Salesforce Objects with Form Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_content_form_handler.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_content_form_handler.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d384d88b31472cf2c9173c9667a1eb19c58f8c249b5bffca30884e008bd62d9a
description: Use a form handler to capture data from a form on an external website and use that data to create or update records in Salesforce. Form handlers make it possible to use the existing forms on your site without updating your site to use forms created in Salesforce. When you create a form handler, you specify the field names in your existing form and the Salesforce fields that they map to.
products:
  - Marketing
release: "264"
---
# Use a Form Handler to Update Salesforce Objects with Form Data

Use a form handler to capture data from a form on an external website and use that data to create or update records in Salesforce. Form handlers make it possible to use the existing forms on your site without updating your site to use forms created in Salesforce. When you create a form handler, you specify the field names in your existing form and the Salesforce fields that they map to.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70248e47">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70248e47 ">To create a form handler:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70248e47 ">
              <p>Marketing Cloud Manager permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Any CMS workspace contributor
                role</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70248e47 ">To publish a form handler:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70248e47 ">
              <p>Marketing Cloud Manager permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">A CMS workspace contributor role of
                content admin or content manager</p>
            </td>

          </tr>
        </tbody>
      </table>

When you create a form handler, you also create a data source in Data 360. This data source stores the data the form captures. Before creating a form handler and a corresponding data source, think about how best to structure the data the form captures. There are two general patterns for designing the data structure: explicit field names and generic field names.

In a data source that uses explicit field names, specify each field name in the data model. This structure is easy to understand, but requires modifying the object every time you add a field. A data model with an explicit structure resembles this example.

 
| Field Name | Type |
| --- | --- |
| First Name | Text |
| Last Name | Text |
| Email | Text |
| Address | Text |
| Occupation | Text |
| ... | ... |

Alternatively, a data source can use generic field names, or more often a combination of explicit and generic field names. This approach provides more flexibility, allowing you to handle new field names without modifying the object. However, generic field names are ambiguous and require using metadata to describe the attributes in the payload. A data model with a generic structure resembles this example.

 
| Field Name | Type |
| --- | --- |
| First Name | Text |
| Last Name | Text |
| Email | Text |
| Attribute1 | Text |
| Attribute2 | Text |
| Attribute3 | Text |
| ... | ... |

#### See Also

- [_Salesforce Developers_: Integrate Form Submissions with the Connect API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-form-handlers.html)

## Create a Form Handler

1. On the Content tab, select a content workspace to create the form handler in.
2. Click **Add** | **Content**.
3. On the Create CMS Content window, select Form Handler, and then click **Create**.
4. In the top-left corner of the window, next to Untitled, click the pencil icon (![A pencil, indicating a field or setting that you can edit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_content_edit_pencil_icon.png)). Enter a name for the form handler.
5. Add a Data Source.
    1. In the panel on the right, under Data Source, click **Add Data Source**.
    2. Enter a name for the data source.
    3. For Type, select **Salesforce Record**.
    4. For Object, select the type of record the form handler operates on. For example, to update Contact records, select **Contact**.
    5. Save your changes.
6. Map the form fields.
    
    1. From the panel on the left, click a field to capture from the form and drag it to the center of the page. For example, select the Contact object if your form collects information about the user’s First Name, Last Name, or Email address. Repeat this step for every field the form data interacts with.
    2. In the center of the page, click one of the field names you added. Then, in the panel on the right, enter an external field name. Repeat this step for all selected fields.
    
    The external field name is the link between your website form and Salesforce. It connects each field in your form to the Salesforce field that stores the submitted value. Keep these requirements in mind when specifying the fields to capture:
    
    - The external field name you enter must exactly match the HTML name attribute of the field in your form.
    - Date values use the format `YYYY-MM-DD`.
    - Time values use the format `hh:mm:ss`.
    - DateTime values use the format `YYYY-MM-DDTHH:mm:ss.sssZ` (ISO 8601 format).
    - For checkbox values, if the checkbox is selected on the form, Salesforce records it as `true` in the object.
7. Save your changes.

For information about updating your site to handle form submissions securely, see _Developer Documentation_: [Integrate Form Submissions with the Connect API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-form-handlers.html).

## Add Spam Protection to a Form Handler (Optional)

Protect against hacking and spam by adding a hidden honeypot field to your form. When a bot tries to submit a form, it often completes every field in the form, including hidden fields. If you include a honeypot field in your form, the form handler blocks all submissions that include a value in that field.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note Honeypot fields are one component of an effective spam-prevention strategy, but they shouldn’t be the only component you use. Consider using other anti-abuse measures, including [reCAPTCHA](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_form_lp_recaptcha.htm&type=5&language=en_US).

1. From the Spam Protection Fields panel, add the **Honeypot** field.
2. For External Field Name, enter a field name to use for the honeypot.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_tip.png)
    
    Tip Bots try to exploit form fields that allow users to enter text freely. They search for fields with generic labels, such as `company`, `website`, or `fax`. Enter a name that makes the honeypot field an appealing target, but that doesn’t overlap with the data to capture in the form. Don’t use an obvious name, such as `honeypot` or `do_not_fill`.
3. In your form’s HTML, add a hidden input field with the matching name attribute.

## Automate Actions with a Flow

To automate tasks like creating leads or sending emails after a user submits a form, connect a flow to the form handler. In the Flow section of the form handler, click **New Flow** to open Flow Builder.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_important.png)

Important

Add and map all the required fields before creating a flow. If you edit the fields after adding the flow, the flow doesn’t reflect the changes automatically. New versions of the flow include the updated mappings.

When you create a flow from the form handler page, the external field names you specified are available as resources in the flow. Use the values of these external fields in flow decision steps, to personalize message content, and in other flow actions. Also use these resources to modify any object, not just the object you selected when creating the form handler.

## Configure Submission Redirects

In the Submission Redirect section, enter the full URLs to send users to when a form submission succeeds or fails.

## Publish the Form Handler

Publish the form handler to generate the code that connects your website form to Salesforce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note

If your form uses [reCAPTCHA](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_form_lp_recaptcha.htm&type=5&language=en_US), generate and send the required token with the form submission.

1. When you’re ready to publish the form and its flow, click **Publish**.
2. Turn on [web tracking](https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_tracking_external.htm&type=5&language=en_US) to monitor user engagement.

After you publish, the form handler generates the code that you use to [configure your form to send data to the form handler](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_form_handler_connect.htm&release=264.0.0&type=5 "After you create and publish a form handler, configure your external form to send data to Salesforce.").