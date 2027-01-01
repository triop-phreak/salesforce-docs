---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ae8d7435c0fcadf623f519d5bf6ebd936e4a6f75e82195aa2dbecaf45c44bd8
title: Set Up a Forgot Password Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_templates_forgot_pwd.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_forgot_pwd.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07758b81b6b0c90c8b70ddcf2f62bdec200d6bd564ca7b1f840ce2ec3d96cfab
description: Implement a Point of Sale forgot password layout or use a mobile site to streamline the password recovery process. Users can easily reset their passwords, enhancing security and improving user experience.
products:
  - Commerce
release: "264"
---
# Set Up a Forgot Password Layout

Implement a Point of Sale forgot password layout or use a mobile site to streamline the password recovery process. Users can easily reset their passwords, enhancing security and improving user experience.

## Create a Forgot Password Layout

The Forgot Password Layout is created as a normal layout.

1. Go to **Layouts** > **All Layouts**
2. Click **Add Blank Layout**

## Associate ID / User Name field

Associate ID field is configured as a form element:

1. Select a cell
2. Select **Cell Content** > **Form Element**
3. Configure the form element and click **SET FIELD**

![A form displays a username field's settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_templates_forgot_pwd_form.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note The Field (i.e., JSON key) should match the exact value that the relevant backend systems expect.

## PIN

PIN is used to validate the user. PIN is setup in store associate creation form under **Store Manager** > **Associates** \> **Add**.

Users will be able to reset their own password by entering the correct PIN. The setup for the PIN field on the Password reset layout like this:

![A form displays options for a text field defining a PIN.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_templates_forgot_pwd_pin.png)

## Enter New Password

Associates can add the new password. The password rules can be setup in input validation rules expression. This field can contain regex rules.

![A form displays options for a text field defining a replacement password.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_templates_forgot_pwd_new.png)

## Confirm New Password

Associate should add the same password again for the system to reset their password

![A form displays options for a confirming new password button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_templates_forgot_pwd_confirm.png)

Both new password and Confirm Password should be made into hidden text.

## Submit Button

The submit button is configured as a form element with a button action of "Forgot Password."

1. Select a cell
2. Select **Cell Content** > **Form Element** > **Button**
3. Specify the button text (e.g., "SUBMIT")
4. For the **Button Action** select Forgot Password
5. Click **SET FIELD**

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_tip.png)

Tip To edit a form element double click the cell.

![A form displays options for a reset password button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_templates_forgot_pwd_submit.png)

## App Config Setting

To use a Forgot Password Layout:

1. Click **EDIT CONFIG**
2. Go to the ALL tab and search for "Forgot"
3. Select the Forgot Password Layout from the dropdown
4. Click **SAVE**

To use a mobile site for the forgot password workflow:

1. Click **EDIT CONFIG**
2. Go to the ALL tab and search for "Forgot"
3. Enter the Forgot Password Url
4. Click **SAVE**

## Forgot Password Deeplink

The forgot password workflow can be launched from a hamburger menu or layout. The deeplink's behavior depends on whether a Forgot Password Layout or URL is assigned to the app config. In the deeplink picker select **Deeplink Type** > **Account** > **Forgot Password**