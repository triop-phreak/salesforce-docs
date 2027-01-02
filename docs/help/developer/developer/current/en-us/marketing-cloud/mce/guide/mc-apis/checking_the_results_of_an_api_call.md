---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9973c13bd056e82373b899bb396418ddb7c97e6b7b1f57398a100c94b547b7cb
title: Check the Results of an API Call
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/checking_the_results_of_an_api_call.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/checking_the_results_of_an_api_call.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69fb26702d12cf0d6a2600429100265115a949d1ed00c732dd44c01ca961aba1
products:
  - Marketing Cloud Engagement
---
# Check the Results of an API Call

This page contains information about checking the results of an API call.

## Why Check the Results of an API Call

After making an API call, you need to check the results of that call to determine whether it was successful and possibly take action based on the success or failure of the call.

## How to Check the Results of an API Call

Use the sample code below as a model for your own call.

### Sample .NET Code

```
public static bool CheckResults(string status, ET.Integration.WSDL.CreateResult[] results, out string error, out string newID)
{
    error = null;
    newID = null;
    // If no results, then return true
    if ((results == null) || (results.Length == 0))
    {
        return true;
    }
    //Check the status
    if (status.Equals("OK"))
    {
        return true;
    }
    // Check the results
    for (int i = 0; i < results.Length; i++)
    {
        if (results[i].StatusCode.Equals("OK"))
        {// The status is OK so get the ID
            if (results[i].NewID > 0)
                newID = results[i].NewID.ToString();
            else if (!string.IsNullOrEmpty(results[i].NewObjectID))
                newID = results[i].NewObjectID;
    }
    else
    {// The status is something else so get the error
            if (!string.IsNullOrEmpty(results[i].StatusMessage))
            {
                    error = results[i].StatusMessage;
            }
        }
    }
    // Return true if we have an ID and no error
    return (!string.IsNullOrEmpty(newID) && string.IsNullOrEmpty(error));
}
```
