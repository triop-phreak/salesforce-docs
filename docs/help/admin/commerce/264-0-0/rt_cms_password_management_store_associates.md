---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5575977663ef039d8d42aa592c3330a5d345b03410a1779c24253578d79b373
title: Password Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_password_management_store_associates.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_password_management_store_associates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: babd7a0c1644834a4f0c65378c502a5ca417aec2a6d091041a474b79f309ea7c
description: Password management in Point of Sale CMS controls store associates' login authentication using Point of Sale Identity Management.
products:
  - Commerce
release: "264"
---
# Password Management

Password management in Point of Sale CMS controls store associates' login authentication using Point of Sale Identity Management.

## CMS - Configuration & Setup

Password management involves two sets of configurations, one at the Associate Level and another at the Brand Level.

## Associate Level

- **Last Login Time:** records the timestamp of the associate's last login.
- **Number of Unsuccessful Login Attempts**: resets upon successful login.
- **Date Password Updated**: Tracks when the associate's password was last updated.
- **Password Reset Pin**: used in the 'Forgot Password' flow.
    - Example: passwordPin = birthMonth+"/"+birthDay;

## Brand Level

These settings can be configured through CMS > Store Settings.

- **Maximum number of incorrect Login attempts**: Maximum number of incorrect login attempts allowed.
- **Days After Which Account Will Be Locked**: Defines the maximum number of days an associate's account will be locked if the password isn't changed.
- **Days After Password Reset to Prompt for Upcoming Password**: specifies the maximum number of days before prompting an associate to change their password. It is recommended not to exceed 90 days for security compliance.
    - Example of How These Settings Work:
        - Suppose the "Days after which account will be locked" is set to 90, and the "Days after password reset to prompt for upcoming password" is set to 80. Here's how these settings function:
        - On day 80 (10 days before password expiration), associates will start receiving prompts to change their password.
        - The new password will have a 90-day validity before the next expiration.
        - If a password is reset on, say, day 30, it will remain valid for 90 days from the reset date, and the associate will be prompted for another reset on day 80.
        - If the associate enters the correct old password after "Days after which account will be locked" have passed, the POS app treats it as a valid login but forces the user to change the password immediately. The user can't proceed without updating their password if the old password has passed "Days after which account will be locked". Be aware that the system doesn't treat this as an invalid login attempt but requires the user to update their password.

## Additional Brand Level Configuration

- **Store Associate Password complexity Regex**: A Regular Expression that enforces complexity rules for passwords (for example requiring uppercase and lowercase characters).
- **Store Associate invalid password error message**: The message displayed to the user when a password has expired.
- **Password Reset on First Login**: This option can be enabled or disabled based on specific requirements. Enabling it forces users to reset their password when logging in for the first time using a password set by corporate.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)
    
    Note While this setting is generally applied store-wide, it can be overridden for individual associates. For example, an API update disables the feature for a specific associate. Additionally, this setting is tracked at the individual associate level to avoid repeatedly prompting associates to reset their password
- **Number of previous passwords that can't be used**: Number of previous passwords that can't be used.