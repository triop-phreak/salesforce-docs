---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67bec411d091e8a3fe5b6b5a72c3f77cb7369edfeb6e3018f1cba5881a87b9b2
title: Attach a Policy to the IAM Role
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/loyalty-receipt-iampolicy.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-iampolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4875c4fc489ccde55522d80aac8eff0e9cbd4b9ec1ab72288eca2dd81da23a94
products:
  - Loyalty Management
---

# Attach a Policy to the IAM Role

After you create an Identity and Access Management (IAM) role for your S3 bucket, create a policy and attach the policy to the IAM role. Policies define the actions for IAM roles and users.

|Required Editions|
|-----------------|
|Available in: all editions that have Loyalty Management enabled|

1.  Log in to your AWS Management Console.

2.  From the Services menu, find and select **IAM**.

3.  From the navigation menu, click **Roles**.

4.  Click the IAM role that you created.

5.  Under Permissions, from Add permissions, select **Attach policies**.

    If you see the Create policy button instead of the Attach policies button, click Create policy and follow the subsequent steps.

6.  From the navigation menu, under Access management, click **Policies**, and then click **Create policy**.

7.  From Service, select **S3**.

8.  In the Actions allowed list, find and select the PutObject write action.

9.  Under Resources, click **Add ARNs**.

10. Specify the ARNs.


    1.  Enter your S3 bucket name as the resource bucket name.

    2.  In Resource object name, select **Any object name**.

    3.  Click **Add ARNs**.

11. Click **Next**.

12. On the Review and create page, enter your policy name and description, and then click **Create policy**.

    The policy is created, you can now attach this policy to the IAM role.

13. On the Policies page, find and select your policy.

14. Click **Entities Attached**.

15. Under Attached as a permissions policy, click **Attach**, and select the IAM role that you created.

16. Click **Attach policy**.

17. From the navigation menu, under Access management, click **Roles**, and then select the role that you created.

18. Under Permissions, from Add permissions, select **Attach Policies**.

19. Select the **AdministratorAccess** option, and then click **Add permissions**.


