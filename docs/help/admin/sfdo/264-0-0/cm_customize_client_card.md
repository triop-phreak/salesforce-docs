---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edcf46cf8800aadbf44ee0221e28307337e348df7429892a8d2c1df99842916a
title: Customize the Client Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/cm_customize_client_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.cm_customize_client_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0633b60e2efd0f14c97b9748d23cce2d368f89672899153f18b591c2c4d98b4e
description: The Client Card displays at the top of a Contact record and shows all of the most important information about a Contact, including name, a photo, contact information, critical alerts, and Client ID.
products:
  - Nonprofit
release: "264"
---
# Customize the Client Card

The Client Card displays at the top of a Contact record and shows all of the most important information about a Contact, including name, a photo, contact information, critical alerts, and Client ID.

- **[Show or Hide Elements](https://help.salesforce.com/s/articleView?id=sfdo.cm_customize_client_card.htm&release=264.0.0&type=5)**  
    Edit the Client Card to hide Client Alerts, Mailing Address, or the Manage Client ID button.
- **[Exclude the Client Photo](https://help.salesforce.com/s/articleView?id=sfdo.cm_customize_client_card.htm&release=264.0.0&type=5)**  
    Remove the Client Photo Component from the Client Card.
- **[Add the Client Photo](https://help.salesforce.com/s/articleView?id=sfdo.cm_customize_client_card.htm&release=264.0.0&type=5)**  
    Add the Client Photo component to the Client Card.
- **[Customize Fields](https://help.salesforce.com/s/articleView?id=sfdo.cm_customize_client_card.htm&release=264.0.0&type=5)**  
    Customize which fields are displayed on the Client Card.
- **[Customize Role Badges](https://help.salesforce.com/s/articleView?id=sfdo.cm_customize_client_card.htm&release=264.0.0&type=5)**  
    Display badges that denote the roles a Contact plays in your organization; for example, Client, Donor, or Volunteer.
- **[Customize the Client ID Generator](https://help.salesforce.com/s/articleView?id=sfdo.cm_customize_client_card.htm&release=264.0.0&type=5)**  
    To generate Client IDs based on your organization's numbering convention, customize the Client ID Generator.

## Show or Hide Elements

Edit the Client Card to hide Client Alerts, Mailing Address, or the Manage Client ID button.

1. Click the **Contacts** tab.
2. Click a Contact’s name.
3. Click ![Setup gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Edit Page**.
4. Click on the Client Card component to edit Client Card Details.
    
    ![Edit page showing Client Card component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/clientcardcomponent.png)
5. Select the elements you want to show.
    
    ![Client Card Details checkboxes to control display](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/clientcarddetails.png)
6. Click **Save**.
7. Use ![Back icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/back.png) to return to the Contact record.

In the Client Photo area, you can choose to hide the Badge, Pronouns, or Watchlist.

1. Click ![Setup gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Edit Page**.
2. Click the Client Photo component to edit its elements.
    
    ![Edit page showing Client Photo component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/clientphotocomponent.png)
3. Select the elements you want to show.
    
    ![Client Photo component checkboxes to control display](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/clientphotodetails.png)
4. Click **Save**.
5. Use ![Back icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/back.png) to return to the Contact record.

## Exclude the Client Photo

Remove the Client Photo Component from the Client Card.

1. On the Contact detail page, click ![Setup gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Edit Page**.
2. Click ![Trash can icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/phototrash.png) in the Client Photo Component.
    
    ![Shows an empty component slot after removal of the Client Photo](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/nophotocomponent.png)
3. Drag the Client Card details to the top component slot.
    
    ![Shows position of Client Card details to the top component slot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/clientcardup2.png)
4. Click **Save**.
5. Use ![Back icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/back.png) to return to the Contact record.

The Client card without a photo now looks like this:

![Client Card with no Client Photo component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/clientcardnophoto.png)

## Add the Client Photo

Add the Client Photo component to the Client Card.

1. Click ![Setup gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Edit Page**.
2. Search for the **Client Photo** component.
3. Drag the component back to the Client Photo slot on the page.
    
    ![Drag Client Photo component to photo slot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/returnphoto.png)
4. Click **Save**.
5. Use ![Back icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/back.png) to return to the Contact record.

## Customize Fields

Customize which fields are displayed on the Client Card.

1. Click ![Setup gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Setup**.
2. Click the **Object Manager** tab.
3. In the list of objects, click **Contact**.
4. Click **Field Sets**.
5. Click **Client Card**.
6. Drag the field into the Client Card field set and place it where you want it to appear on the Client Card. To remove a field, drag it back to the palette.
7. Click **Save**.

## Customize Role Badges

Display badges that denote the roles a Contact plays in your organization; for example, Client, Donor, or Volunteer.

By default, the Case Management app includes one role badge, Client. This badge displays on the Client Card under the Client Photo.

You can create additional badges as needed. In this example, we'll create a custom Donor Role Badge.

1. Click ![Setup gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Setup**.
2. Click the **Object Manager** tab.
3. In the list of objects, click **Contact**.
4. Click **Fields & Relationships**.
5. Click **New**.
6. Select **Checkbox**.
7. Click **Next**.
8. Enter the details of the checkbox.
    
    - Enter a Field Label. In our example, we enter Donor.
    - Next to Default Value, select **Unchecked**.
    - The field name is automatically populated.
    - Optionally, add a description and help text that describes to your users what the checkbox does.
        
        ![Field label, name, description and help text for Donor custom field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/rolebadgeisdonor.png)
9. Click **Next**.
10. Select **Visible** for the appropriate profiles, including Case Manager: Salesforce, Case Manager: Salesforce Platform, and System Administrator.
    
    ![Profile visibility settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/rolebadgeisdonorviz.png)
11. Click **Next**.
12. Add the field to the **Case Management Layout**.
13. Click **Save**.

Next, place the custom field on the Case Management page layout:

1. Click **Page Layouts**.
2. Click **Case Management Page Layout**.
3. From the field layout palette, drag the Donor field under the Client field on the page layout.
    
    ![Animation showing placement of the Donor field on the page layout](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/fieldisdonorlayout.gif)
4. Click **Save**.

Now, add a field to the Role Badges field set:

1. Click **Field Sets**.
2. Click **Role Badges**.
3. Enter the name of the role badge you created in **Quick Find**. In our example, we enter Donor.
4. Drag the Donor field from the palette to In the Field Set, under the Client field.
    
    ![Animation showing placement of the Donor field in the Role Badges field set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/case_management/images/rolebadges_repeat.gif)
5. Click **Save**.

## Customize the Client ID Generator

To generate Client IDs based on your organization's numbering convention, customize the Client ID Generator.

When a user clicks **Manage Client ID** on a Client Card, then clicks **Generate Random Client ID**, the client is assigned a unique Client ID following a Client ID Pattern. The default Client ID Pattern is 8-randomly generated numbers. You can customize the Client ID Pattern to match the convention used by your organization. Your custom Client ID Pattern must contain at least 8 characters and can use the following placeholders:

- % - random number
- @ - random letter
- Any other character returns itself

For example, CL-@@@@%%%% could return CL-RXFD1793 or CL-THDL0485.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/setup.png), then click **Setup**.
2. Enter Custom Settings in the Quick Find box, then select **Custom Settings**.
3. Click **Manage** next to Client Settings.
4. Choose the part of your organization to apply the Client ID Pattern to:
    - To set the Client ID Pattern for everyone, click **New** above Default Organizational Level Value. If a Client ID Pattern already exists, you'll see **Edit** instead of New. Edit the pattern in **Client ID Pattern**, then click
        
        **Save**.
    - To set the Client ID Pattern for a specific profile or user, click **New** above Setup Owner. You can also edit or delete an existing setting. Specify a profile or user, edit the pattern in **Client ID Pattern**, then click **Save**.