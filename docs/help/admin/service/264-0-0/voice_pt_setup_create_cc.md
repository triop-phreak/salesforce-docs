---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2dba3d7bf78eab1fb66c20c8b5aaf08dc42019c1762e6b88e71970db6fe01c8d
title: Create Your Partner Telephony Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_pt_setup_create_cc.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_pt_setup_create_cc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bec0695a40b08228ca38b07f8a466c94f0a92b06f1e01536118b91c8dd3857ed
description: After you install your partner telephony provider or Contact Center as a Service (CCaaS) provider’s managed package from AppExchange, you can create your Salesforce Voice (formerly Service Cloud Voice) contact center. Depending on your partner provider, you may need to create an XML contact center definition file and import it into Voice. Use the sample contact center definition file as a model, and check with your provider for additional vendor-specific configuration information.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create Your Partner Telephony Contact Center

After you install your partner telephony provider or Contact Center as a Service (CCaaS) provider’s managed package from AppExchange, you can create your Salesforce Voice (formerly Service Cloud Voice) contact center. Depending on your partner provider, you may need to create an XML contact center definition file and import it into Voice. Use the sample contact center definition file as a model, and check with your provider for additional vendor-specific configuration information.

### Required Editions

This article applies to:

- Salesforce Voice with Partner Telephony

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91376e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91376e72 ">To view the Partner Telephony Setup page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91376e72 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91376e72 ">To view the Partner Telephony Contact Centers page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91376e72 ">Customize Application AND Manage Call Centers</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91376e72 ">To create and manage a contact center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91376e72 ">Salesforce Voice Contact Center Admin (Partner Telephony)</td>

          </tr>
        </tbody>
      </table>

## Specify the Public Key

Before you start, ask your telephony provider for the public key, so you can add it to the contact center. The public key isn’t required to create the contact center, but it’s required to make and receive calls using Voice.

There are two ways to specify the public key:

- If your partner telephony provider requires a contact center definition file, copy and paste the public key into the definition file, or
- If your partner telephony provider doesn’t require a definition file, after you create the contact center, add it to on the contact center’s details page.

If your partner telephony provider requires a contact center definition file, follow these steps.

1. To download files from Github, go to the top-level directory [https://github.com/service-cloud-voice/examples-from-doc](https://github.com/service-cloud-voice/examples-from-doc) and click **Code**, then click **Download zip**. The entire repository is downloaded as a zipped file.
    
    For most telephony providers, use the sample file `partner_telephony_cc_import.xml` downloadable at [https://github.com/service-cloud-voice/examples-from-doc/blob/main/callcenter/](https://github.com/service-cloud-voice/examples-from-doc/blob/main/callcenter/).
2. Edit the file and replace the generic values with the values for your contact center. Save the file as an `.xml` file.
3. Copy and paste the public key into the file.

## Add a Contact Center

1. From Setup, in the Quick Find box, enter Partner Telephony Setup, then select **Partner Telephony Setup**.
2. In the _Set Up Your Contact Center_ section, under Create Your Contact Center, click **New**.
3. Select your partner telephony or CCaaS provider. Providers whose managed packages you installed are shown here.
4. Choose whether to create a contact center or use an existing one.
    - Create a contact center if setting up Salesforce Voice with Partner Telephony.
    - Use an existing contact center to add Salesforce Voice to a partner contact center with Bring Your Own Channel for CCaaS Messaging capabilities.
5. If you are creating a new contact center and your telephony provider supports it, enter your contact center display and internal names, or upload the `.xml` file that contains your contact center definition. Click **Next**.
6. Complete the details required by your telephony provider. If your partner telephony provider supports additional Voice features like user syncing or Einstein Conversation Insights, select a named credential. Click **Finish**.
7. If your telephony provider has enabled the connector URL option in your package, select your preferred connector URL. The login URL is auto-populated based on the connector URL. If the telephony provider doesn’t give additional URL list, the connector URL and login URL in the ConversationVendorInfo are the default values.
    
    If you're creating a contact center through the messaging setup flow, the default connector and login URLs are used. But after creating the contact center, you can update the URLs from the contact center details page.
8. Check that your contact center is shown in the Contact Centers list view.
    
    From Setup, in the Quick Find box, enter Partner Telephony Contact Centers, then select **Partner Telephony Contact Centers**. The list view page shows created contact centers.

## Next Steps for Salesforce Voice Setup

Now that you’ve created your contact center, it’s time to configure it. For example, add service reps to the contact center, set up your phone channel, and set up reps’ and supervisors’ workspaces.

#### See Also

- [Configure Your Contact Center](https://help.salesforce.com/s/articleView?id=service.voice_contact_center_configure.htm&release=264.0.0&type=5 "To enable service reps to talk to customers on the phone, set up a phone channel and add the reps to the contact center. To enable reps and supervisors to interact in the contact center, set up their workspaces.")