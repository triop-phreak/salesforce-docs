---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eedb130aa90c9be569e60dff734d070fe8d16f9161761216fc349717df2954b6
title: Troubleshoot AgentExchange Leads
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/appexchange-troubleshoot-leads.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-troubleshoot-leads.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b20f923efd5272165fcdaa22e0e41492a5aa4bca313ca6332f4efc8d10048dd
products:
  - AppExchange
---

# Troubleshoot AgentExchange Leads

You enabled lead collection for your AgentExchange listing. However, the lead count in your org is different than you expect. Learn how lead routing rules, reCAPTCHA verification, and other settings determine what leads AgentExchange sends to your Salesforce org.

## Custom Lead Routing Rules

Typically, you set up custom lead routing rules to prevent duplicate or unwanted leads from reaching your sales team.

For example, an employee at your company watches your AgentExchange listing’s demo video. When prompted for contact information, they enter a company email address. AgentExchange records this interaction as a lead. From a sales perspective, it’s an unwanted lead.

To prevent leads from users with your company’s email address from propagating to your Salesforce org, you can create a custom lead routing rule.See [Guidelines for Assignment Rules](https://help.salesforce.com/s/articleView?id=service.customize_leadrules.htm&type=5).

## Customer Contact Preferences

Customer can choose to share their contact info with, and allow contact from, AgentExchange providers. AgentExchange sends only leads to your Salesforce org for customers who allow provider contact.

## Web-to-Lead reCAPTCHA

To receive AgentExchange leads in your Salesforce org, disable Require reCAPTCHA Verification in your org’s Web-to-Lead settings. If reCAPTCHA is enabled, AgentExchange leads aren’t sent to your org.

![Web-to-Lead Setup page with an orange circle around the Require reCaptcha Verification label and checkbox](https://developer.salesforce.com/docs/media/web-to-lead-setup.png)

## State and Country/Territory Picklists

AgentExchange sends leads to your org via Web-to-Lead. Users provide contact info for the lead by completing the AgentExchange Web-to-Lead form. They’re required to select a country or territory from a picklist. The selected country or territory is saved as a text value. For example, a user selects Japan. The saved value is the full name of the country, Japan. The AgentExchange lead is sent to your org with country set to Japan.

In orgs with state and country/territory picklists enabled, you can optionally populate these picklists with predefined, standard state and country lists that Salesforce provides. You can also edit country names and integration values, also known as developer names.

The Web-to-Lead form uses the integration values from the state and country/territory picklists. For AgentExchange lead creation to succeed, the integration value for a country/territory in your org must match the value captured on the AgentExchange Web-to-Lead form. In our example, they must both be Japan.

![The country and territory details configuration page in a Salesforce org showing that both the name and integration value are set to Japan](https://developer.salesforce.com/docs/media/country-territory-details-edit.png)

Changing country/territory names doesn’t affect AgentExchange lead creation, but changing integration values does. Don’t change integration values. The country or territory sent in an AgentExchange lead must match an integration value in your org. If there’s no match, lead creation fails. The same issue occurs with state picklists.

To avoid state and country/territory picklist-related lead failures, you have two options. Use the standard picklist integration values, or add duplicate states and countries/territories to your picklists.

-   Use Standard Picklist Integration Values

    To implement this option, use the Salesforce standard state and country/territory picklists in your org, and leave the integration values as-is. We recommend this option for most partners.

    With this option, AgentExchange leads propagate to your org with full state and country/territory names. The names match integration values in the standard picklists.

-   Add Duplicate States and Countries/Territories to Your Picklists

    Implement this option if you require two-letter state or country/territory abbreviations in your org. For example, you show abbreviations in the user interface, or use them to integrate with other systems.

    Add duplicate states and countries/territories to your picklists with different integration values. Set one value to the two-letter state or country/territory abbreviation. Set the other value to the full state or country/territory name. Make only the two-letter abbreviation picklist entries visible.

    With this option, AgentExchange leads propagate to your org with full state and country/territory names, which match the full name integration values in your org. You also have two-letter integration values to use as needed.


## Duplicate Rules

If your org uses duplicate rules, review your duplicate rule settings to ensure they don't inadvertently prevent incoming leads from being captured. When a duplicate rule blocks a lead, Salesforce doesn't send a notification, and the lead is lost.

To resolve this problem, configure a bypass for AgentExchange Leads:

1.  From Setup, enter `Duplicate Rules` in the Quick Find box, then select **Duplicate Rules**.
2.  Find the duplicate rule on the Lead object, usually Standard Lead Duplicate Rule or a custom alternative, and click **Edit**.
3.  Set Action On Create to **Allow**.
4.  Next to Action On Edit, deselect the **Alert** checkbox. If enabled, lead creation fails.
5.  Under Conditions, set a filter logic:
    -   Field is Lead: Lead Source
    -   Operator is Starts with
    -   Value is SFDC-
6.  Set the rule's Order to the lowest available number to ensure it runs before your other blocking duplicate rules.
7.  Click **Save**.

With this in place, AgentExchange leads are created even when they match existing records, while your other duplicate rules continue to operate normally for leads from other sources.

For more information, see [Standard Lead Duplicate Rule](https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_standard_lead_rule.htm&type=5).

## Lead Capture Timing

After you enable lead capture for an AgentExchange listing, the configuration can take up to 10 minutes to sync. If a customer submits a request during this time, the lead isn't created. To avoid this, turn on lead capture before you publish your listing.

**See Also**  


-   [Leads](https://help.salesforce.com/s/articleView?id=sales.leads_def.htm&type=5)
-   [Standard Countries for Address Picklists](https://help.salesforce.com/articleView?id=admin_state_country_picklists_standard_countries.htm)
-   [Integration Values for State and Country Picklists](https://help.salesforce.com/articleView?id=admin_state_country_picklists_integ_values.htm)
-   [Leads](https://help.salesforce.com/s/articleView?id=sales.leads_def.htm&type=5&language=en_US)
-   [Standard Countries for Address Picklists](https://help.salesforce.com/articleView?id=admin_state_country_picklists_standard_countries.htm&language=en_US)
-   [Integration Values for State and Country Picklists](https://help.salesforce.com/articleView?id=admin_state_country_picklists_integ_values.htm&language=en_US)

