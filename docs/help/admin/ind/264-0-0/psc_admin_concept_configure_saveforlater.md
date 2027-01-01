---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ceba24dc72ce4f5fa79263ac2f396824bdd12b144fcbcdb669941fd24138b01d
title: Allow Applicants to Save Forms for Later
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_admin_concept_configure_saveforlater.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_configure_saveforlater.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4b1ba4335f9c6fd6e19bd8c7392d4817f849bb688772b2c9afde93dd954f845
description: Give applicants the option to save a partially completed Omniscript form on an Experience Cloud site and return later to finish it.
products:
  - Public Sector
release: "264"
---
# Allow Applicants to Save Forms for Later

Give applicants the option to save a partially completed Omniscript form on an Experience Cloud site and return later to finish it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53163e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53163e65 ">To create Omniscript forms:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53163e65 ">OmniStudio Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53163e65 ">To edit Omniscript Saved Sessions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53163e65 ">OmniStudio Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53163e65 ">To create, customize, and publish Experience Cloud sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53163e65 ">
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create and Set Up Experiences</p>
            </td>

          </tr>
        </tbody>
      </table>

It's the lucky constituent who goes online to apply for a license, permit, or benefit and has the time and all of the information they need to complete the form in one sitting. So give applicants the ability to save a partially completed application and return to it later to finish it. That way, they can bookmark links, launch a saved instance from an object page, or email the link to someone.

To allow applicants to save for later, first configure the Save for Later option in your Omniscript form. Then add the Vlocity LWC Omniscript Wrapper component to your Experience Cloud site so that applicants can access the saved form. Finally, if desired, configure where the saved Omniscript launches in Public Sector by mapping URLs of saved Omniscripts to custom fields on the Omniscript Saved Sessions object.

When the applicant saves the form for later from the Experience Cloud site, Omnistudio saves the snapshot of the Omniscript in the Omniscript Saved Session object. In addition, Public Sector creates a record on the Preliminary Application Reference object that looks up to the applicant and the application. The Preliminary Application Reference record also points to the Omniscript Saved Session record through the OmniScriptInstanceId attribute on the Saved Application URL field. After the applicant submits the form, the final version is saved as a business license application or individual application record.

## Turn On the Save for Later Option

Enable the Save for Later option on your Omniscript forms.

1. In Omnistudio, select the Omniscript form.
2. In the Setup panel, under Save Options, select **Allow Save for Later**.
3. Configure the options, such enabling autosave and specifying the number of days until the saved form expires.
4. (Optional) Configure where saved Omniscript forms (or instances) launch in Public Sector Solutions by mapping instance URLs to custom fields on the Omniscript Saved Session object.
5. Preview, test, and activate the Omniscript.

## Make Saved Omniscripts Available on Your Constituent Portal

Now, make saved Omniscript forms available to applicants on your Experience Cloud site.

1. From Setup, in the Quick Find box, search for Digital Experiences and then select **All Sites**.
2. Next to your site name, click **Builder**.
3. Create or go to the page where you want applicants to access their saved Omniscript form.
4. Click ![The Components icon, which is a lightning bolt](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/components_icon.png), and drag the **Vlocity LWC Omniscript Wrapper** component onto the content area of the page.
5. For LWC Omniscript Name, enter c: followed by the component name of your Omniscript. The component name includes the type, subtype, and language of your Omniscript, without spaces.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
    
    Note To access saved Omniscript forms on your portal, Experience Cloud site members need read and edit access for the File Based Omniscript Name field on the Omniscript Saved Sessions object. See the prerequisites article for setting up your Public Sector licensing and permitting, benefits, or other site for information on granting object permissions to Experience Cloud site users.

#### See Also

- [Save and Resume an Omniscript](https://help.salesforce.com/s/articleView?id=xcloud.os_save_and_resume_an_omniscript_9465.htm&type=5&language=en_US)
- [Omnistudio on Experience Cloud](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_on_experience_cloud.htm&type=5&language=en_US)