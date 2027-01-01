---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 247f67958ce22ac2ba823ad8da87ec6b27c2f080d355d3100acfbc128b7811a6
title: Customer Lists Preferences for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_customer_lists_preferences.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_customer_lists_preferences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75e6742336af30db7849e24c2734b3b704837427efc1fffb00f833bf1f953b4a
description: Control how your storefront responds when a customer fails a login attempt. Lock an account after a specified number of failed attempts to prevent brute-force attempts to crack the customer's password.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Customer Lists Preferences for B2C Commerce

Control how your storefront responds when a customer fails a login attempt. Lock an account after a specified number of failed attempts to prevent brute-force attempts to crack the customer's password.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Sites** | **Customer Lists**.
3. Select a customer list to edit.
4. In the **Customer Profile Retention** section, enter how many days Salesforce B2C Commerce stores customer profiles.
    
    B2C Commerce automatically removes a profile if a customer doesn't visit the site within the specified number of days. Leave blank if you never want to remove customer profiles.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note Use the data cleanup job to delete expired customers.
5. To use the data cleanup job to delete expired customers, go to **Operations** | **Jobs**.
6. Use job `sfcc-data-cleanup`.
    
    This job includes the job-step `CleanupExpiredCustomers`. The step checks the customer retention value, in order, against LASTVISITTIME, LASTLOGINTIME, and CREATIONDATE. The step marks all customers who have been inactive for more than the defined retention days as expired and processes them for deletion.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note For production environments, the customer retention period is 730 days.
7. Configure the Customer Login Settings.
    1. Turn on or turn off customer lockout after the specified number of tries.
        
        This field is set to `True` by default for all customers to prevent brute-force password guessing attempts. Customers can wait 30 minutes for the lockout period to expire or reset their password immediately, which allows for account access and continued shopping. Site administrators can set this field to `False` to turn off this security feature.
    2. Enter a value for the **Maximum Invalid Login Attempts**, from 1 to 200.
    3. Select the Lockout Effective Period, from 1 minute to 10 days (default is 30 minutes).
    4. Select the Login Attempt Reset Time, from **Never** to 1 day (default is 30 minutes).
    5. Select the Minimum Password Length.
    6. Enter the Minimum Password Special Characters required for a valid password.
        
        Any character other than A-Z, a-z, or 0-9 counts as a special character, including the at (@) sign. Business Manager shows these examples: $%/()\[\]{}=?!.,-\_\*|+~#.
    7. Select if the password requires letters. If `True`, select if any letter case or a mix of letter case is required.
    8. Select if the password requires numbers.
    9. Select the Passwords Expire In interval, the period after which a password expires, from Never to 90 days (default is `Never`).
    10. Select the Password Reset Tokens Expire In interval, the period after which a password reset token expires, from 5 minutes to 1 day.
8. Click **Apply** to accept your changes, or **Reset** to reject your changes.

#### See Also

- [Configure Login Settings for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_login_settings.htm&release=264.0.0&type=5 "Configure user password restrictions and login lockout policies. All possible values comply with the Payment Card Industry Data Security Standard (PCI DSS). To comply with PCI DSS, Business Manager logs users out after 15 minutes of inactivity. You can't change this timeout value.")