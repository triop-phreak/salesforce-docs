---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 931efcdb53fe5866912d9b0fa6b1e6e1de29490a244f351af9aa766193348b49
title: Create an API Gateway
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/loyalty-receipt-apigateway.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-apigateway.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9164973fd4d52fb3bea5a1ea9e951f1633a988fc4d63079222905b08b7c9c61a
products:
  - Loyalty Management
---

# Create an API Gateway

Create an API Gateway that serves as an entry point for all incoming API requests.

|Required Editions|
|-----------------|
|Available in: all editions that have Loyalty Management enabled|

1.  Log in to your AWS Management Console.

2.  From the Services menu, find and select **API Gateway**.

3.  Click **Create API**.

4.  Under REST API, click **Build**.

5.  Enter a name and description for the new API, and then click **Create API**.

6.  Click **Create resource**.

7.  Enter `{bucket}` as the resource name.

8.  Select **CORS (Cross Origin Resource Sharing)**, and then click **Create resource**.

9.  To create another resource for bucket, select **bucket**, and then click **Create resource**.

10. Enter `{filename}` as the resource name.

11. Select **CORS (Cross Origin Resource Sharing)**, and then click **Create resource**.

12. To create a method under filename, select **filename**, and then click **Create method**.

13. For the Method type, select **PUT**.

14. Select **AWS service** as the integration type. 

15. From AWS Region, select the region of your S3 bucket.

16. From AWS service, select **Simple Storage Service (S3)**.

17. Select **PUT** as the HTTP method.

18. Select **Use path override** as the action type.

19. In Execution role, paste the ARN for the IAM role that you created earlier.

20. Click **Create method**.

21. On the PUT-Method Execution page, click **Integration request.**

22. Click **Edit**.

23. Expand URL path parameters, and click **Add path**, and enter these details:

    -   Name: `bucket`
    -   Mapped from: `method.request.path.bucket`
24. Save your changes.

25. Under Integration request, click **Edit**, and then expand URL path parameters.

26. Click **Add path** again, and enter these details:

    -   Name: `filename`
    -   Mapped from: `method.request.path.filename`
27. Save your changes.

28. From the navigation menu, click **API settings**.

29. To allow all the media types, under Binary media types, click **Manage media types**.

30. Click **Add binary media type**, and enter `*/*`.

31. Save your changes.

32. Similarly, create the Get and Delete methods under ` /{bucket}/{filename}`.


