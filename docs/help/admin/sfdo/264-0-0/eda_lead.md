---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 874dd2b16347d731b036a390fc2309a8d4af389b41877bac735dacd82bb95b3b
title: Lead
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_lead.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_lead.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d925b7306f63ecdac900aeb119c612ed64315609054c180cc3e79b6d00ea5c8
description: Lead represents a potential student to an educational institution or program.
products:
  - Education
release: "264"
---
# Lead

Lead represents a potential student to an educational institution or program.

- **[Sample Uses for Lead](https://help.salesforce.com/s/articleView?id=sfdo.eda_lead.htm&release=264.0.0&type=5)**  
    Recruiting and admissions teams typically track two types of potential students about whom little is known—suspects and prospects.
- **[Lead Record Types](https://help.salesforce.com/s/articleView?id=sfdo.eda_lead.htm&release=264.0.0&type=5)**  
    Create leads record types for your institution if required. Education Data Architecture doesn't provide any record types for Leads.
- **[Configure Lead](https://help.salesforce.com/s/articleView?id=sfdo.eda_lead.htm&release=264.0.0&type=5)**  
    Set up and maintain the Lead object in Education Data Architecture.
- **[Create Lead Records](https://help.salesforce.com/s/articleView?id=sfdo.eda_lead.htm&release=264.0.0&type=5)**  
    Create leads in Education Data Architecture by importing them or by using automation, or manually create a lead from the Lead object.
- **[Convert Lead Records to Contact Records](https://help.salesforce.com/s/articleView?id=sfdo.eda_lead.htm&release=264.0.0&type=5)**  
    When you convert a Lead is up to your institution, but we recommend doing so when a suspect signals interest, thus becoming a prospect. When converting a Lead, the fields on the record create three records: Contact, Account, and optionally Opportunity.
- **[Things to Know About Maintaining Lead Data](https://help.salesforce.com/s/articleView?id=sfdo.eda_lead.htm&release=264.0.0&type=5)**  
    Check new Account records periodically to ensure their Account Names follow your naming convention.

## Sample Uses for Lead

Recruiting and admissions teams typically track two types of potential students about whom little is known—suspects and prospects.

Suspects haven't yet signaled interest in your institution while prospects have. In EDA K-12 Architecture Kit, we recommend using Leads to represent suspects, and Contacts to represent prospects. When suspects become prospects, you can convert their Lead records to Contact, Account, and Opportunity records.

Here's how some institutions use Leads in a recruiting context.

- University—Track suspects, perhaps gathered from a list provided by a testing service or recruiting event, who are good candidates for your marketing efforts.
- K-12—For private and charter schools, use Leads to personalize interactions and narrow the field of suspects.

Leads are an excellent way to track prospects at the top of your recruiting funnel. Using Leads instead of Contacts when a potential student's data first enters EDA K-12 Architecture Kit gives you many advantages, such as native Lead scoring and personalized marketing campaigns that allow you to better track and report demonstrated interest. Separating Leads from the Contacts who are invested in your institution keeps your data clean and your marketing precise.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_note.png)

Note If you'd like to use Leads for prospects too, that's fine. Just make sure that your institution has clear guidelines for converting a prospect to a Contact. Keep in mind that you can't use EDA's custom objects or features until the Lead record is converted. 

## Lead Record Types

Create leads record types for your institution if required. Education Data Architecture doesn't provide any record types for Leads.

## Configure Lead

Set up and maintain the Lead object in Education Data Architecture.

- **[Initial Configuration for Lead](https://help.salesforce.com/s/articleView?id=sfdo.eda_lead.htm&release=264.0.0&type=5)**  
    It's essential to understand how to configure Lead-related settings and processes in Salesforce before you create Lead data in EDA. Understanding how EDA creates and names Accounts for converted Leads is critical. Review these resources to make sure you have the full picture.
- **[Keep Up with Lead Updates](https://help.salesforce.com/s/articleView?id=sfdo.eda_lead.htm&release=264.0.0&type=5)**  
    Consider these updates, depending on which version of Education Data Architecture you originally installed.

### Initial Configuration for Lead

It's essential to understand how to configure Lead-related settings and processes in Salesforce before you create Lead data in EDA. Understanding how EDA creates and names Accounts for converted Leads is critical. Review these resources to make sure you have the full picture.

- [Configure Lead Settings](https://help.salesforce.com/s/articleview?id=sfdo.eda_configure_leads_settings.htm)
- [Customize Administrative and Household Account Names](https://help.salesforce.com/s/articleview?id=sfdo.eda_custom_admin_and_hh_account_names.htm)
- A Table-Driven Trigger Management (TDTM) rule controls the naming of Account records created during Lead conversion. For more information, see [Apex Class Descriptions for EDA](https://help.salesforce.com/s/articleview?id=sfdo.eda_apex_class_descriptions.htm).

### Keep Up with Lead Updates

Consider these updates, depending on which version of Education Data Architecture you originally installed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:75%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">If Installed Before Version</td>
                <td class="slds-cell-wrap" style="vertical-align:top;">Configuration Task</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;"> <span>1.114</span> (Summer '21)</td>
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <ul>
                    <li>
                      <p>To manage the Automatically Rename Lead-Converted Accounts setting from EDA Settings, see <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_education_cloud_settings.htm" target="_blank">Education Cloud Settings</a>.</p>
                    </li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>

## Create Lead Records

Create leads in Education Data Architecture by importing them or by using automation, or manually create a lead from the Lead object.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_important.png)

Important Remember that when you convert a Lead, its fields are used to populate the Account, Contact, and Opportunity records. Before creating and converting Leads, learn about the settings that impact Lead-converted Account names in [Configure Accounts Created During Lead Conversion](https://help.salesforce.com/s/articleview?id=sfdo.eda_configure_leads_settings.htm). Also review how the standard Lead fields are mapped to the Account, Contact, and Opportunity fields in [Lead Conversion Field Mapping](https://help.salesforce.com/articleview?id=sales.lead_conversion_mapping.htm&type=5) in Salesforce Help.

### Create Lead Records with Import or Automation

Most institutions create Leads by importing a list of suspect data. For detailed import considerations, see [Recommended Data Import Sequence for EDA](https://help.salesforce.com/s/articleview?id=sfdo.eda_data-import-sequence.htm). 

If your website includes an inquiry form, you can set up Web-to-Lead to generate Leads based on the data they provide in that form. You could even set up automation using Flow and Apex to automatically convert these Leads to Contacts. Work with the person in your institution who owns the form to update it with the necessary Salesforce code. For detailed information about Web-to-Lead, see [Generate Leads from Your Website](https://help.salesforce.com/articleview?id=sales.setting_up_web-to-lead.htm&type=5) in Salesforce Help.

Make sure your import process or automation takes into consideration how you’ll populate the required Company field on Lead records, and how that works with the EDA Settings that determine how Accounts are named when Leads are converted.

### Create a Lead Manually

1. Click the Leads tab and click **New**. If you don't see the tab, find it from the App Launcher.
2. Enter relevant details, paying attention to these fields.
    
    Last Name
    
    This field is required.
    
    Company
    
    This field is required.
    
    If you've configured Automatically Rename Lead-Converted Accounts in EDA Settings, what you enter for Company isn't used to name the Account when the Lead is converted.
    
    If you haven't configured Automatically Rename Lead-Converted Accounts in EDA Settings, enter a name that matches the naming conventions of the account model you're using in EDA. For example, if you're using an Administrative Account model, enter Lombard Administrative Account for a suspect named Louis Lombard. 
    
    Lead Status
    
    This field is required. Choose Open - Not Contacted, Working - Contacted, or other values that your institution has defined.
3. Save your changes.

## Convert Lead Records to Contact Records

When you convert a Lead is up to your institution, but we recommend doing so when a suspect signals interest, thus becoming a prospect. When converting a Lead, the fields on the record create three records: Contact, Account, and optionally Opportunity.

1. Open the Lead record and click **Convert**.
2. Enter the relevant details for the new records, paying attention to these Account fields.
    
    Account Name
    
    If you've configured Automatically Rename Lead-Converted Accounts in EDA Settings, what you enter for Company doesn't matter. You can leave the value that was inherited from the Lead record.
    
    Record Type
    
    Select a record type. Typically, this is Administrative or Household.
    
    If you've configured Automatically Rename Lead-Converted Accounts in EDA Settings, select one of the record types you've specified for the setting to ensure that you name the Account appropriately.
3. If using Opportunities, specify a name for the Opportunity that makes sense for your institution. By default, the value is the Company name followed by a hyphen.
4. Click **Convert**.

After a Lead is converted, we recommend creating an Affiliation record connecting the Contact record to an Account record, like the academic program the person is interested in. Then use the Role field on the Affiliation record to identify the Contact record as a prospect.

For steps on how to convert a Lead, see [Convert Qualified Leads](https://help.salesforce.com/articleview?id=sales.leads_convert.htm&type=5) in Salesforce Help. For full mapping details, see [Lead Conversion Field Mapping](https://help.salesforce.com/articleview?id=sales.lead_conversion_mapping.htm&type=5).

## Things to Know About Maintaining Lead Data

Check new Account records periodically to ensure their Account Names follow your naming convention.

If you find any that don't align, you can update them from EDA Settings by selecting [Update All Administrative Account or Household Account Names](https://help.salesforce.com/s/articleview?id=sfdo.eda_custom_admin_and_hh_account_names.htm).

If you frequently import large lists of suspects, managing Leads can be an overwhelming task. Create a dashboard to help you monitor suspects through the different stages. Then create a strategy for maintaining Leads, as some leads tend to persist over time, while others require periodic purging to maintain data integrity.

Consider how to handle duplicate Leads. For example, if a suspect is included in a list from a testing service, and then again in a list for a recruiting event, two Lead records can result for the same suspect. Include duplicate cleanup in your maintenance strategy. Also review [Merge Duplicate Leads](https://help.salesforce.com/articleview?id=sales.leads_merge.htm&type=5) in Salesforce Help.

If your recruitment process requires updating Lead records after they've been converted, assign your staff the View and Edit Converted Leads permission. For more information, see [Let Users View and Edit Converted Leads](https://help.salesforce.com/articleview?id=sales.leads_view_edit_converted.htm&type=5) in Salesforce Help.

Lastly, review additional [Things to Know About Leads](https://help.salesforce.com/articleview?id=sales.leads_supplemental.htm&type=5) in Salesforce Help.