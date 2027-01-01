---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1e90b4108b51664d6bfebe6dc8893efdbc872e61ee7f85dcad8a5b54d8ba8ed
title: Customize Household Names
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_customize_household_names.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_customize_household_names.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0ff06e5083ab804b00fe8cca4545f647529c5561a9901e42511b2c4ae002c65
description: Find out more about customizing household names.
products:
  - Nonprofit
release: "264"
---
# Customize Household Names

Find out more about customizing household names.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Watch the Nonprofit Salesforce How-To Series video about [Automatic Household Naming](https://www.youtube.com/watch?v=-Rf7-sKRdyY).

- **[Overview: About Household Naming](https://help.salesforce.com/s/articleView?id=sfdo.npsp_customize_household_names.htm&release=264.0.0&type=5)**  
    Nonprofit Success Pack supports the Household Account model and automatic Household naming.
- **[Customize the Household Name Format](https://help.salesforce.com/s/articleView?id=sfdo.npsp_customize_household_names.htm&release=264.0.0&type=5)**  
    NPSP uses the Household Name Format to determine the Household Account Name.
- **[Customize the Formal Greeting Format](https://help.salesforce.com/s/articleView?id=sfdo.npsp_customize_household_names.htm&release=264.0.0&type=5)**  
    NPSP uses the Formal Greeting Format to determine the Household's Formal Greeting.
- **[Customize the Informal Greeting Format](https://help.salesforce.com/s/articleView?id=sfdo.npsp_customize_household_names.htm&release=264.0.0&type=5)**  
    NPSP uses the Informal Greeting Format field to determine the Household's Informal Greeting.
- **[Customize Name Connector, Name Overrun, and Name Sequence](https://help.salesforce.com/s/articleView?id=sfdo.npsp_customize_household_names.htm&release=264.0.0&type=5)**  
    The name connector, name overrun, and name sequence also affect the appearance of your Household names and greetings.
- **[Other Custom Format Examples](https://help.salesforce.com/s/articleView?id=sfdo.npsp_customize_household_names.htm&release=264.0.0&type=5)**  
    Choosing "other" from the Household Name Format, Formal Greeting Format, or Informal Greeting Format lets you design your own custom format. You can create your own format from scratch, or copy and paste from one of these examples.
- **[Create Your Own Custom Format From Scratch](https://help.salesforce.com/s/articleView?id=sfdo.npsp_customize_household_names.htm&release=264.0.0&type=5)**  
    The key to creating your own custom naming format from scratch is understanding the format components.
- **[Exclude a Name](https://help.salesforce.com/s/articleView?id=sfdo.npsp_customize_household_names.htm&release=264.0.0&type=5)**  
    You can exclude Contact names from Household Names, Formal Greetings, and Informal Greetings.
- **[Refresh All Household Names](https://help.salesforce.com/s/articleView?id=sfdo.npsp_customize_household_names.htm&release=264.0.0&type=5)**  
    Once you've made changes to Household Name formatting, you can refresh the naming for all existing Household names and greetings.
- **[Automatic Household Renaming](https://help.salesforce.com/s/articleView?id=sfdo.npsp_customize_household_names.htm&release=264.0.0&type=5)**  
    There are certain actions that trigger an automatic update of the Household name. For example, if you update the value of a Contact field that's included in the Household Naming formula, NPSP will automatically update the Household Name.
- **[Disable Automatic Household Naming](https://help.salesforce.com/s/articleView?id=sfdo.npsp_customize_household_names.htm&release=264.0.0&type=5)**  
    If you don't want the NPSP to name your Households automatically for you, you can disable the automatic Household Naming feature.
- **[Use Your Own Custom Household Naming](https://help.salesforce.com/s/articleView?id=sfdo.npsp_customize_household_names.htm&release=264.0.0&type=5)**  
    Once you've made changes to Household Name formatting, you can refresh the naming for all existing Household names and greetings.
- **[Household Naming FAQ](https://help.salesforce.com/s/articleView?id=sfdo.npsp_customize_household_names.htm&release=264.0.0&type=5)**  
    Get answers to common questions about household naming. Manually edit the generated name, include custom fields, understand anonymous households, and more.

## Overview: About Household Naming

Nonprofit Success Pack supports the Household Account model and automatic Household naming.

This means that when you create a new Contact in Salesforce, NPSP creates a new Household Account record, and generates its name based on the name of the new Contact. For example, when you create the Jamal Jones Contact record, NPSP creates the Jones Household.

By default, automatic household naming functionality:

- Creates the name of the new Household Account based on the last name of the new Contact.
- Creates formal and informal greetings based on the Contact's name.
- Updates Household names and greetings when you update Contact names, or add or remove Contacts from the Household.

The best place to see this in action is in the Account Detail section of the Household Account record:

![Account Detail section of a Household Account record showing Household Name, Formal Greeting, and Informal Greeting fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/cust_hh_names_acctdetail.png)

In this example, NPSP displays the default Household Name, Formal Greeting, and Informal Greeting based on the two Contacts in the Household: **Harold Malloy** and **Elise Malloy**. But what if you wanted your Formal Greeting to be "Mr. and Mrs. Malloy" instead of the default "Harold and Elise Malloy"? Or what if you wanted to omit a Contact name from one or both of the Greetings?

The rest of this article describes how you can customize automatic Household naming to fit the needs of your organization.

## Customize the Household Name Format

NPSP uses the Household Name Format to determine the Household Account Name.

To change the Household name setting:

1. In NPSP Settings, click **People** | **Households**.
2. Click **Edit.**
3. Select a format from the **Household Name Format** field:
    - **\-none-** Does not generate a Household Name, leaving it up to the user to assign one.
    - **{!LastName} Household** Generates a Household name such as “Smith Household” or “Smith and Jones Household,” depending on the number of Contacts in the Household.
    - **{!{!FirstName}} {!LastName} Household** Generates a Household name such as “John Smith Household” or “John and Jane Smith Household”.
    - **{!LastName} ({!{!FirstName}}) Household** Generates a Household name such as “Smith (John) Household”, “Smith (John and Jane) Household” or “Smith (John) and Doe (Jane) Household”.
    - **{!LastName} Family** Generates a Household name such as “Smith Family” or “Smith and Jones Family”.
    - **{!{!FirstName}} {!LastName} Family** Generates a Household name such as “John Smith Family” or “John and Jane Smith Family”.
    - **{!LastName} ({!{!FirstName}}) Family** Generates a Household name such as “Smith (John) Family”, “Smith (John and Jane) Family” or “Smith (John) and Doe (Jane) Family”.
    - **{!{!Salutation}} {!FirstName} {!LastName} Family** Generates a Household name such as "Mr. John Smith Family" or "Mr. and Mrs. John Smith Family".
    - **{!Account.npe01\_\_One2OneContact\_\_r.LastName} Family** Generates a Household name such as "Smith Family".
    - **{!LastName} ({!Account.Billing.City}) Family** Generates a Household name such as "Smith (Seattle) Family".
    - **other** Allows you to specify your own naming convention. See [Other Custom Format Examples](https://help.salesforce.com/s/articleView?id=sfdo.npsp_gift_entry.htm&release=264.0.0&type=5 "Prepare your NPSP Salesforce org to add or edit donations and related information in one entry form.") for sample formats you can copy and paste. See [Create Your Own Custom Format From Scratch](https://help.salesforce.com/s/articleView?id=sfdo.npsp_gift_entry.htm&release=264.0.0&type=5 "Prepare your NPSP Salesforce org to add or edit donations and related information in one entry form.") for detailed information on designing your own format. 
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
        
        Note The **Examples for Household Name Format** field further down on the Households Settings page shows a preview of Household Names based on your current selection. The following preview is what's shown when you choose the **{!LastName} ({!{!FirstName}}) Household** option:
        
        ![Shows Household Name examples such as: "Smith (Sam) Household", "Smith (Sam and Sally) Household"](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/cust_hh_names_formatexamples.png)
4. Click **Save**.

## Customize the Formal Greeting Format

NPSP uses the Formal Greeting Format to determine the Household's Formal Greeting.

To change the formal greeting setting:

1. In NPSP Settings, click **People** | **Households**.
2. Click **Edit.**
3. Select an option from the **Formal Greeting Format** field:
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
    
    Note
    
    The **Examples for Formal Greeting Format** field further down on the Households Settings page shows a preview of Formal Greetings based on your current selection. The following preview is what's shown when you choose the {!{!FirstName}} {!LastName} option:
    
    ![Formal Greeting preview field showing Formal Greeting examples such as "Sam Smith", "Sam and Sally Smith"](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/cust_hh_name_formal_greeting_examples.png)
    
    - **\-none-** Does not generate a Formal Name at all. The field will remain blank.
    - **{!{!FirstName}} {!LastName}** Generates a formal greeting such as “John Smith” or “John and Jane Smith”.
    - **{!{!Salutation} {!FirstName}} {!LastName}** Generates a formal greeting such as “Dr. John Smith”, or “Dr. John and Mrs. Jane Smith”.
    - **{!{!Salutation}} {Firstname} {Lastname}** Generates a formal greeting such as "Mr. & Mrs. John Doe".
    - **other** Allows you to specify your own naming convention. See [Other Custom Format Examples](https://help.salesforce.com/s/articleView?id=sfdo.npsp_gift_entry.htm&release=264.0.0&type=5 "Prepare your NPSP Salesforce org to add or edit donations and related information in one entry form.") for sample formats you can copy and paste. See [Create Your Own Custom Format From Scratch](https://help.salesforce.com/s/articleView?id=sfdo.npsp_gift_entry.htm&release=264.0.0&type=5 "Prepare your NPSP Salesforce org to add or edit donations and related information in one entry form.") for detailed information on designing your own format.
4. Click **Save.**

## Customize the Informal Greeting Format

NPSP uses the Informal Greeting Format field to determine the Household's Informal Greeting.

To change the Informal Greeting setting:

1. In NPSP Settings, click **People** | **Households**.
2. Click **Edit.**
3. Select an option from the **Informal Greeting** field:
    
    - **\-none-** Does not generate an Informal Name at all. The field will remain blank.
    - **{!{!FirstName}}** Generates an informal greeting such as “John” or “John and Jane”.
    - **{!{!FirstName}} {!LastName}** Generates an informal greeting such as “John Smith” or “John and Jane Smith”.
    - **other** Allows you to specify your own naming convention. See [Other Custom Format Examples](https://help.salesforce.com/s/articleView?id=sfdo.npsp_gift_entry.htm&release=264.0.0&type=5 "Prepare your NPSP Salesforce org to add or edit donations and related information in one entry form.") for sample formats you can copy and paste. See [Create Your Own Custom Format From Scratch](https://help.salesforce.com/s/articleView?id=sfdo.npsp_gift_entry.htm&release=264.0.0&type=5 "Prepare your NPSP Salesforce org to add or edit donations and related information in one entry form.") for detailed information on designing your own format.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
    
    Note The **Examples for Informal Greeting Format** field further down on the Households Settings page shows a preview of Informal Greetings based on your current selection. The following preview is what's shown when you choose the {!{!FirstName}} {!LastName} option:
    
    ![Examples for Informal Greeting format such as "Sam", "Sam and Sally", "Sam, Sally and Suzie"](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/cust_hh_name_informal_greeting_examples.png)
4. Click **Save.**

## Customize Name Connector, Name Overrun, and Name Sequence

The name connector, name overrun, and name sequence also affect the appearance of your Household names and greetings.

1. Click the **NPSP Settings** tab. If you don't see the tab, find it in the App Launcher (![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/app_launcher_icon.png)).
2. Click **People** | **Households**.
3. Click **Edit.**
4. Use the appropriate editable fields to customize the name connector, name overrun, or name sequence. See below for specific instructions.
5. When you're finished, click **Save**.

- **[Customize the Name Connector](https://help.salesforce.com/s/articleView?id=sfdo.npsp_customize_household_names.htm&release=264.0.0&type=5)**  
    The Name Connector joins multiple contacts together in the Name, Formal Name, and Informal Name fields.
- **[Customize the Name Overrun](https://help.salesforce.com/s/articleView?id=sfdo.npsp_customize_household_names.htm&release=264.0.0&type=5)**  
    The Name Overrun value is a text value that replaces a long list of names in a Household Name, Formal Greeting, or Informal Greeting.
- **[Customize the Name Sequence](https://help.salesforce.com/s/articleView?id=sfdo.npsp_customize_household_names.htm&release=264.0.0&type=5)**  
    You can change the order of Contact names in Household Names, Formal Greetings, and Informal Greetings

### Customize the Name Connector

The Name Connector joins multiple contacts together in the Name, Formal Name, and Informal Name fields.

The default value is “and”, however you can override that value with any value, such as “&” or “y”. (There are no restrictions as to the value.)

### Customize the Name Overrun

The Name Overrun value is a text value that replaces a long list of names in a Household Name, Formal Greeting, or Informal Greeting.

The **Contact Overrun Count** is the number that indicates the maximum number of names you want to show. For example, you might have nine members of a Household, but you certainly wouldn't want to list out all of their names in the Household name or a greetings. By setting the Contact Overrun Count to 2, and the Name Overrun value to “Other Family Members,” your Household Name Format would look as follows:

![Name Overrun](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/cust_hh_names_nameoverrun.png)

### Customize the Name Sequence

You can change the order of Contact names in Household Names, Formal Greetings, and Informal Greetings

1. Navigate to the Household Account or Household object record whose Contact names you want to re-order.
2. Click **Manage Household**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
    
    Note If you don't see the Manage Household button, you likely have an earlier version of NPSP, and might need to [enable the button in Salesforce setup](https://help.salesforce.com/s/articleView?id=sfdo.npsp_required_config.htm&release=264.0.0&type=5 "If you installed Nonprofit Success Pack (NPSP) from the installer, perform these configuration steps to make NPSP function as intended.").
3. On the Manage Household page, drag the Contact cards from left to right to re-order them.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
    
    Note If you don't see the Manage Household page, you likely upgraded to Nonprofit Success Pack or later from a previous version. For more information, see [Upgrade to Nonprofit Success Pack from a Previous Version of NPSP](https://help.salesforce.com/s/articleView?id=sfdo.npsp_upgrade_from_a_previous_version.htm&release=264.0.0&type=5 "This guide is for users considering the upgrade from a previous version of NPSP to the latest version.").
4. Click **Save**.

## Other Custom Format Examples

Choosing "other" from the Household Name Format, Formal Greeting Format, or Informal Greeting Format lets you design your own custom format. You can create your own format from scratch, or copy and paste from one of these examples.

For more information on creating your own format, see [Create Your Own Custom Format From Scratch](https://help.salesforce.com/s/articleView?id=sfdo.npsp_gift_entry.htm&release=264.0.0&type=5 "Prepare your NPSP Salesforce org to add or edit donations and related information in one entry form.").

For the following examples, we're using the Smith Household, with these Household members (listed in this order on the Household record): Justin Smith (Primary Contact), Laila Smith (Spouse), Makayla Smith, Malik Smith.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18101e750">If you want the naming convention to look like this:</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18101e753">Use this format:</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="If you want the naming convention to look like this:" class="slds-cell-wrap" style="vertical-align:top;" headers="d18101e750 ">Mr. &amp; Mrs. Smith</td>

              <td data-label="Use this format:" class="slds-cell-wrap" style="vertical-align:top;" headers="d18101e753 ">
                <p>
                  <code>{!{!Salutation}} {!LastName}</code>
                </p>
                <p style="margin-bottom:0;">(You must also set <strong>Contact Overrun Count</strong> to 2 AND leave <strong>Name Overrun</strong> blank.)</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="If you want the naming convention to look like this:" class="slds-cell-wrap" style="vertical-align:top;" headers="d18101e750 ">Justin, Laila, Makayla and Malik Smith</td>

              <td data-label="Use this format:" class="slds-cell-wrap" style="vertical-align:top;" headers="d18101e753 ">
                <code>{!{!FirstName}} {!Last Name}</code>
              </td>

            </tr>
            <tr class="">
              <td data-label="If you want the naming convention to look like this:" class="slds-cell-wrap" style="vertical-align:top;" headers="d18101e750 ">Justin, Laila, Makayla and Malik Smith Family (Seattle)</td>

              <td data-label="Use this format:" class="slds-cell-wrap" style="vertical-align:top;" headers="d18101e753 ">
                <code>{!{!FirstName}} {!LastName} Family ({!Account.BillingCity})</code>
              </td>

            </tr>
            <tr class="">
              <td data-label="If you want the naming convention to look like this:" class="slds-cell-wrap" style="vertical-align:top;" headers="d18101e750 ">Justin Smith, Laila Smith, Makayla Smith and Malik Smith</td>

              <td data-label="Use this format:" class="slds-cell-wrap" style="vertical-align:top;" headers="d18101e753 ">
                <code>{!{!FirstName} {!LastName}}</code>
              </td>

            </tr>
          </tbody>
        </table>

For the following examples, the Pittman Household has these Household members: Angelo Pittman, Robert Andrews, and Grace Andrews.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18101e835">If you want the naming convention to look like this:</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18101e838">Use this format:</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="If you want the naming convention to look like this:" class="slds-cell-wrap" style="vertical-align:top;" headers="d18101e835 ">Mr. Pittman and Mr. Andrews</td>

              <td data-label="Use this format:" class="slds-cell-wrap" style="vertical-align:top;" headers="d18101e838 ">
                <p>
                  <code>{!{!Salutation}} {!LastName}</code>
                </p>
                <p style="margin-bottom:0;">with the <strong>Contact Overrun Count</strong> set to 2)</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="If you want the naming convention to look like this:" class="slds-cell-wrap" style="vertical-align:top;" headers="d18101e835 ">Pittman and Andrews Family</td>

              <td data-label="Use this format:" class="slds-cell-wrap" style="vertical-align:top;" headers="d18101e838 ">
                <code>{!LastName} Family</code>
              </td>

            </tr>
            <tr class="">
              <td data-label="If you want the naming convention to look like this:" class="slds-cell-wrap" style="vertical-align:top;" headers="d18101e835 ">Pittman and Andrews Family (California)</td>

              <td data-label="Use this format:" class="slds-cell-wrap" style="vertical-align:top;" headers="d18101e838 ">
                <code>{!LastName} Family ({!Account.BillingState})</code>
              </td>

            </tr>
            <tr class="">
              <td data-label="If you want the naming convention to look like this:" class="slds-cell-wrap" style="vertical-align:top;" headers="d18101e835 ">Angelo Pittman and Robert and Grace Andrews</td>

              <td data-label="Use this format:" class="slds-cell-wrap" style="vertical-align:top;" headers="d18101e838 ">
                <code>{!{!FirstName}} {!LastName}</code>
              </td>

            </tr>
            <tr class="">
              <td data-label="If you want the naming convention to look like this:" class="slds-cell-wrap" style="vertical-align:top;" headers="d18101e835 ">Angelo Pittman, Robert Andrews and Grace Andrews</td>

              <td data-label="Use this format:" class="slds-cell-wrap" style="vertical-align:top;" headers="d18101e838 ">
                <code>{!{!FirstName} {!LastName}}</code>
              </td>

            </tr>
          </tbody>
        </table>

## Create Your Own Custom Format From Scratch

The key to creating your own custom naming format from scratch is understanding the format components.

### Field References

To reference a field whose values you want to include in the Household Name, use open and closed braces, an exclamation mark, and the API field name. Examples:

```
{!firstname}
{!mailingcity}
{!lastname}
{!pet_name__c}
{!npsp__Primary_Affiliation__c}
```

### Static Text

You can use static text in your Household Name Format. For example, if you want to append the phrase "Group" to the end of every household name, simply use the text along with any fields you want to include. For example, use the format below to yield **Smith Group** as the Household Name (for a Household with Contacts Ethan Smith and Jordan Smith).

```
{!lastname} Group
```

### Repeating Element

If there are fields whose values you want to display from every Contact in the Household, use the repeating element, which starts with an open brace and an exclamation mark, and ends with a closed brace (as highlighted below). For example:

```

                {!{!firstname}} {!lastname}
```

In this example, the first name field is inside the repeating element, so the first name of every Contact in the Household will be displayed: **Ethan and Jordan Smith**.

If we include the last name field inside the repeating element, like so:

```

                    {!{!firstname} {!lastname}}
                
                
```

Our Household Name will be **Ethan Smith and Jordan Smith**.

You can include as many fields as you want inside the repeating element. But you can only use the repeating element once in your formula:

This works (one repeating element): `**{!**{!salutation} {!firstname} {!lastname} ({!MailingCity}) **}**`

This doesn't work (more than one repeating element): `**{!**{!firstname}**} {!**{!mailingcity}**}**`

Any field that's outside of the repeating element has its value pulled from the Primary Contact. For example:

```

                    {!{!firstname}} ({!mailingcity})
```

In this example, Mailing City is outside of the repeating element, so its value will be pulled from the Primary Contact's mailing city.

Notice the static text parentheses around the mailing city field in the above example. This will result in parentheses around the mailing city in the Household Name: **Ethan and Jordan (Shoreline)**.

### Last Name Grouping

NPSP uses the Last Name field to group repeating values.

For example, you have a Household with Contacts Yididya Moore, Hannah Johnson, Diamond Johnson.

And your Household Name Format is this:

```
{!{!FirstName}} {!LastName} Household
```

In this case, First Name is the repeating value. Since Hannah and Diamond have the same last name, NPSP groups them together. So your Household Name will be **Yididya Moore and Hannah and Diamond Johnson Household**.

## Exclude a Name

You can exclude Contact names from Household Names, Formal Greetings, and Informal Greetings.

1. Navigate to the Household Account or Household object record whose Contact you want to exclude from a Household Name or greeting.
2. Click **Manage Household**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
    
    Note If you don't see the Manage Household button, you likely have an earlier version of the NPSP, and might need to [enable the button in Salesforce setup](https://help.salesforce.com/s/articleView?id=sfdo.npsp_required_config.htm&release=264.0.0&type=5 "If you installed Nonprofit Success Pack (NPSP) from the installer, perform these configuration steps to make NPSP function as intended.").
3. On the Manage Household page, choose your exclusions from the Contact cards.
    
    ![Manage Household example image showing exclusions checked.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/cust_hh_names_managehh.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
    
    Note If you don't see the Manage Household page, you likely upgraded to NPSP 3.0 or later from a previous version. For more information, see [Upgrade to Nonprofit Success Pack from a Previous Version of NPSP](https://help.salesforce.com/s/articleView?id=sfdo.npsp_upgrade_from_a_previous_version.htm&release=264.0.0&type=5 "This guide is for users considering the upgrade from a previous version of NPSP to the latest version.").
4. Click **Save**.

## Refresh All Household Names

Once you've made changes to Household Name formatting, you can refresh the naming for all existing Household names and greetings.

However, name refreshing is an irreversible process, and should not be done without careful consideration.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_tip.png)

Tip Before running this process, create a backup of your data by exporting a full report of all Household Accounts or Household object records that contain these four fields: ID, Name, Formal Greeting, Informal Greeting.

1. In NPSP Settings, click **Bulk Data Processes** | **Refresh Household Names**.
2. **Carefully review the WARNING section before refreshing Household names**.
3. If you haven't already, disable all custom validation rules. (See below for more information.)
4. Click the **Refresh All Household Names** button to start the process.

**Disabling Custom Validation Rules**.

Custom validation rules can prevent the automatic Household naming process from properly completing. You should disable all custom validation rules on the Account object (Household Account model) or on the Household object (One-to-One and Individual “Bucket” models) before you begin the refresh process. Once the refresh process is complete, you can re-enable your custom validation rules.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/setup.png), then click **Setup**.
2. Click the **Object Manager** tab.
3. Disable custom validation rules in one of the following places:
    - Click **Account,** then click **Validation Rules** (Household Account model)
    - Click **Households**, then click **Validation Rules** (One-to-One or Individual models)

## Automatic Household Renaming

There are certain actions that trigger an automatic update of the Household name. For example, if you update the value of a Contact field that's included in the Household Naming formula, NPSP will automatically update the Household Name.

Here's a list of actions that will trigger NPSP to update the Household Name:

- Update to any Contact field that's included in the naming formula
- Adding or removing a Contact from a Household.
- Updates to the npo02\_\_SYSTEM\_CUSTOM\_NAMING\_\_c field on Household
- Updates to any of the naming fields directly on the Household record
- Removing or deleting the last Contact in a Household and making the Primary Contact field blank. (With these two actions, NPSP will rename the Household “Anonymous”.)

## Disable Automatic Household Naming

If you don't want the NPSP to name your Households automatically for you, you can disable the automatic Household Naming feature.

1. Click the **NPSP Settings** tab. If you don't see the tab, find it in the App Launcher (![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/app_launcher_icon.png)).
2. Click **People** | **Households**.
3. Click the **Edit** button at the top of the page.
4. Deselect the Automatic Household Naming checkbox and click **Save**.

## Use Your Own Custom Household Naming

Once you've made changes to Household Name formatting, you can refresh the naming for all existing Household names and greetings.

The new Apex Class must implement all methods specified in the interface, including methods to construct a Household's Name, Formal Greeting, and Informal Greeting.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_important.png)

Important This field should be used with caution and only by a Developer, as modifying the default value will overwrite the standard Household Naming functionality included with the NPSP.

You can find the **Implementing Class** field in NPSP Settings, under **People** | **Households**.

![Image showing the Implementing Class field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/cust_hh_names_implclass.png)

## Household Naming FAQ

Get answers to common questions about household naming. Manually edit the generated name, include custom fields, understand anonymous households, and more.

- **[What happens if I manually edit the Household Name or the Formal/Informal Greetings?](https://help.salesforce.com/s/articleView?id=sfdo.npsp_customize_household_names.htm&release=264.0.0&type=5)**  
    Salesforce will detect that you have manually overridden one of these three fields on the Household Account or (older) Household object, and will exclude that field from future naming.
- **[How do I reset one of the 3 Name fields back to automatic naming?](https://help.salesforce.com/s/articleView?id=sfdo.npsp_customize_household_names.htm&release=264.0.0&type=5)**  
    Enter 'REPLACE' (all-caps, no quotes) in the fields you want to revert to automatic naming and save the Account record. The field will be recalculated immediately, and will be automatically named going forward.
- **[How do I build my own naming format?](https://help.salesforce.com/s/articleView?id=sfdo.npsp_customize_household_names.htm&release=264.0.0&type=5)**  
    You can create your own naming format.
- **[How do I include custom fields in the Household Name?](https://help.salesforce.com/s/articleView?id=sfdo.npsp_customize_household_names.htm&release=264.0.0&type=5)**  
    You can create your own naming format.
- **[How do I prevent validation rules from blocking changes to the Household Name fields?](https://help.salesforce.com/s/articleView?id=sfdo.npsp_customize_household_names.htm&release=264.0.0&type=5)**  
    If your organization has custom validation rules that prevent saving records with missing or invalid data, those rules could block automatic Household Naming.
- **[Why is my Household suddenly named "Anonymous"?](https://help.salesforce.com/s/articleView?id=sfdo.npsp_customize_household_names.htm&release=264.0.0&type=5)**  
    If you remove or delete the last Contact in a Household, and make the Primary Contact field blank, NPSP will rename that Household "Anonymous".

### What happens if I manually edit the Household Name or the Formal/Informal Greetings?

Salesforce will detect that you have manually overridden one of these three fields on the Household Account or (older) Household object, and will exclude that field from future naming.

### How do I reset one of the 3 Name fields back to automatic naming?

Enter 'REPLACE' (all-caps, no quotes) in the fields you want to revert to automatic naming and save the Account record. The field will be recalculated immediately, and will be automatically named going forward.

### How do I build my own naming format?

You can create your own naming format.

See [Create Your Own Custom Format From Scratch](https://help.salesforce.com/s/articleView?id=sfdo.npsp_gift_entry.htm&release=264.0.0&type=5 "Prepare your NPSP Salesforce org to add or edit donations and related information in one entry form.") for detailed information on how to build your own naming format.

### How do I include custom fields in the Household Name?

You can create your own naming format.

See [Create Your Own Custom Format From Scratch](https://help.salesforce.com/s/articleView?id=sfdo.npsp_gift_entry.htm&release=264.0.0&type=5 "Prepare your NPSP Salesforce org to add or edit donations and related information in one entry form.") for detailed information on how to build your own naming format, including custom fields.

### How do I prevent validation rules from blocking changes to the Household Name fields?

If your organization has custom validation rules that prevent saving records with missing or invalid data, those rules could block automatic Household Naming.

To prevent blocking of automatic Household Naming, add this logic to the validation rules:

```
&& NOT(OR(ISCHANGED(Name), ISCHANGED(np02_Formal_Greeting__c), ISCHANGED(np02_Informal_Greeting__c)))
```

Adding the above conditions to your Account or Household validation rules forces those validation rules to ignore any modifications you make to `Name`, `Informal_Greeting__c` or `Formal_Greeting__c`.

### Why is my Household suddenly named "Anonymous"?

If you remove or delete the last Contact in a Household, and make the Primary Contact field blank, NPSP will rename that Household "Anonymous".