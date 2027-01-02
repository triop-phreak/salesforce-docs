---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fec7efd096917834af14dcdf2dee4359556ebf1db1ea01fad6095aa93a525f38
title: Increase Performance of the ContactLensProcessor Lambda Function
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-lambda-contactlensprocessorfunction-increase-performance.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-contactlensprocessorfunction-increase-performance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f35807e0367e7ab868841f054f36fc2d360c1a2e8fa906ae9f2ff3204aa02043
products:
  - Service Cloud Voice
---

# Increase Performance of the ContactLensProcessor Lambda Function

For contact center 11.1 and above, you can enable Contact Lens to use the AWS SSM Lambda extension to fetch keys from the parameter store. This extension increases the Lambda function’s performance. To use this enhancement, configure the ContactLensProcessor Lambda function by adding the AWS-Parameters-and-Secrets-Lambda-Extension layer and the USE_SSM_LAMBDA_EXTENSION environment variable for the Lambda function.

1.  In AWS, log in to the Identity and Access Management console.

2.  Select the region where the Lambda functions are deployed.

3.  Go to Lambda, and then select **\<contact center name\>-ContactLensProcessorFunction**.

4.  In the Layers section, click **Add a layer**.

5.  Select **AWS layers**.

6.  From the AWS Layers dropdown, select **AWS-Parameters-and-Secrets-Lambda-Extension**.

7.  In the Version field, select the **latest provided version**.

8.  Click **Add**.

9.  Open the Configuration tab for this Lambda function.

10. Select **Environment variables**.

11. Click **Edit**.

12. Select **Add environment variable**.

13. Enter `USE_SSM_LAMBDA_EXTENSION` as the environment variable key.

14. Enter `true` as the value environment variable.

15. Save your work.

16. Open the Versions tab for this Lambda function.

17. Click **Publish new version**.

18. Enter a description of the change for this new version, and then click **Publish**.

19. To view the Lambda function details and exit the Versions page, click **\<contact center name\>-ContactLensProcessorFunction**. 

20. Open the Aliases tab.

21. Click the alias.

22. Click **Edit**.

23. Select the latest version.

24. Save your work.


**See Also**  


-   [ContactLensProcessorFunction Lambda Function](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-contactlensprocessorfunction.md)

