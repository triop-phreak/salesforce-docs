---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad81935b20a4ba05ef8c797c009a3326e465b130f34a8d043f8dd6b35684447e
title: Use Custom Scripts in Data 360
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-code-ext/guides/use-custom-script.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/use-custom-script.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 100548a0955640e846ce09c24e8ac37e1ac3b02f882c2589f101a18b8e14f72f
products:
  - Data 360
---
# Use Custom Scripts in Data 360

Create custom Python scripts for Data 360 batch transforms by using your local toolchain: Salesforce CLI, the Code Extension plugin, and the Data Custom Code Python SDK. Write and validate your scripts locally against a sandbox org, then deploy them to your sandbox. After testing in the sandbox, use a data kit to move your batch data transforms and code extensions to production for processing production data.

| Edition Table                                                                                                                                                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: **Developer**, **Enterprise**, **Performance**, and **Unlimited** Editions. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=sf.c360_a_dc_editions.htm&type=5). |

| Permission Sets Needed             |                                                        |
| ---------------------------------- | ------------------------------------------------------ |
| To use custom scripts in Data 360: | Permission set: <ul><li>Data Cloud Architect</li></ul> |

## Step 1: Set up Data 360 Environment

1. Make sure that you have access to a Data 360 org with appropriate permission sets.

2. Make sure that you have access to a Data 360 sandbox with appropriate permission sets. If you don’t have a sandbox, create one. See [Create a Data 360 Sandbox](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_create.htm&type=5).

## Step 2: Enable Code Extension in Feature Manager

1. Go to Data Cloud Setup.
2. Under Feature Management, click **Feature Manager**.
3. To enable Code Extension, click **Enable** next to Code Extension.
4. Agree to the terms and service, and then confirm that you want to enable it.

After you enable the feature, the Code Extension tab appears in the UI. See [Enable Data 360 Features in Feature Manager](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&language=en_US&type=5).

## Step 3: Make Sure That Data Objects Exist

Confirm that your Data 360 sandbox contains the data model objects (DMOs) and the data lake objects (DLOs) that your custom scripts reference.

Your script must read from and write to the same object type: DLOs to DLOs and DMOs to DMOs. Custom scripts read from your source data objects and write transformed results to different data objects, preserving your original data.

**important:** For a DMO-to-DMO transform, you can only write to a transform type DMO. See [_Salesforce Help_: Configure the Transform output node for DMOs](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_output_node_dmo.htm&type=5).

**note:** You must manually assign and audit appropriate governance tags on target DLOs or DMOs that your code extension scripts create or update. This ensures compliance with your organization's governance data policies. Automatic tag propagation for target objects will be supported soon.

## Step 4: Set Up Salesforce CLI for Code Extension on your Local Machine

Salesforce CLI with the Code Extension plugin and the Data Custom Code Python SDK work together as your local toolchain for Code Extension. This setup helps you develop and test custom Python scripts locally, and then deploy them to Data 360 for execution. See [Set Up Salesforce CLI for Code Extension](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/set-up-sdk.md).

## Step 5: Write and Validate a Custom Script

Write and test your custom transform logic in your preferred local development environment, and validate it locally against a sandbox org by using Salesforce CLI. This iterative process helps you catch issues early and refine your logic for production readiness. See [Write and Validate Custom Scripts](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/author-custom-script.md).

**note:** All code extension logs are written to the dedicated `DataCustomCodeLogs__dll` DLO in the default data space, regardless of which data space the code extension runs in. Data governance policies don't apply to the logs DLO, and any user with access to the logs DLO can view its contents. To prevent inadvertent exposure of sensitive information, ensure that your code extension scripts output only the information that is appropriate for users with access to the logs DLO to see. Don't output PII, credentials, or other sensitive data to standard output (for example, Python `print()` statements or console logging).

## Step 6: Deploy Your Custom Script to Data 360 Sandbox

The deployment process packages your Python script, its dependencies, and Data 360 configuration, and then uploads them to Data 360. See [Deploy a Custom Script to Data 360 Sandbox Using UI](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/deploy-custom-code.md).

## Step 7: Check Deployment Status

Monitor your deployment to verify that it’s successful, and your custom script is ready for use. See [Monitor Deployment Details](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/view-deployment-details.md).

## Step 8: Invoke the Custom Script in Data 360 Sandbox

Invoke your code extension by creating a batch data transform that uses your deployed custom script. See [Invoke Code Extension by Creating a Batch Data Transform](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/create-batch-transform.md).

## Step 9: Run the Custom Script in Data 360 Sandbox

Run your code extension by running the batch data transform that uses your deployed custom script. See [Run Code Extension by Running a Batch Data Transform](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/invoke.md).

## Step 10: Monitor Custom Script Execution in Data 360 Sandbox

Monitor your custom script’s execution, review logs, and validate the output in the sandbox to verify that your script transforms the data as expected. If you find issues, return to Step 4 to modify and redeploy your script. See [Run History](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/view-deployment-details.md).

## Step 11: Migrate Code Extension Components to Production Using a Data Kit

Create a DevOps data kit in your sandbox, add your batch data transform after validation in the sandbox, and include any referenced DLOs or DMOs that don't exist in production. When you add a batch data transform, the code extension it references is automatically included. Alternatively, you can add code extensions directly to the data kit and create batch data transforms in production later to associate with the code extension. Review the publishing sequence, publish the data kit, add it to a package, and then deploy to production. See [Migrate Custom Script Data to Production](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/migrate-code-to-prod.md).

## Step 12: Configure Named Credentials in Production for External Callouts 

A data kit does not move named credentials. If your function calls an external service, retrieve and deploy the named credential and external credential to production and configure authentication values. See [Move Named Credentials from Sandbox to Production for Code Extension Callouts](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/migrate-named-credentials-to-prod.md).

## Step 13: Run and Monitor a Batch Data Transform in Production

If you migrated a batch data transform, run your code extension in production by running the batch data transform, and monitor execution to verify that your custom transform works correctly. If you migrated only a code extension without a batch transform, first invoke the migrated code extension by creating a batch data transform that uses it, and then run the batch data transform. See [Invoke Code Extension by Creating a Batch Data Transform](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/create-batch-transform.md), [Run Code Extension by Running a Batch Data Transform](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/invoke.md), and [Run History](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/view-deployment-details.md).

## See Also

- [_Salesforce Help_: Billing Considerations](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_code_extension.htm&type=5)
