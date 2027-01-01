---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bfb0b577d68deba9b36b9012e8091f78ccf88a1517665632be0497382e95640
title: Test Custom Scripts for Life Sciences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_scripts_test.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_test.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25245b7e2ce00d47529a06f31e450223e1c4a157d671ca07be0bf9bc53063da5
description: Because custom scripts aren’t typical Lightning web components, you can’t test them in the same way. Write custom Jest tests to test the Lightning web components that you create as custom scripts for Life Sciences Customer Engagement.
products:
  - Life Sciences
release: "264"
---
# Test Custom Scripts for Life Sciences

Because custom scripts aren’t typical Lightning web components, you can’t test them in the same way. Write custom Jest tests to test the Lightning web components that you create as custom scripts for Life Sciences Customer Engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

See [Test Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/testing.html).

1. Load the script.
    1. Read the script's contents from the file system.
    2. Create a new function that accepts all necessary parameters for the script and includes the script's content as the final parameter.
        
        The parameters that you pass into the function should be mocked versions of the classes and variables that are used in the script. The last parameter should be `return`, followed by the content of your script file.
        
        ```javascript
        // Load the script
        const scriptContent = fs.readFileSync(path.resolve(__dirname, '../inquiryQuestionsValidation.js'));
        const scriptFunction = new Function('env', 'record', 'db', 'ConditionBuilder', 'FieldCondition', `return ${scriptContent.toString()}`);
        ```
2. Mock custom script classes and variables.
    
    To create custom script tests, you must create mocked versions of any out-of-the-box classes and variables and pass them in during testing. If you don’t pass in mocked classes and variables, test failures occur.
    
    ```javascript
    // Mock the classes and variables that are used in the script
    const mockEnv = {
        getOption: jest.fn(),
    };
    const mockDb = {
        query: jest.fn(),
    };
    const mockRecord = {
        stringValue: jest.fn(),
    };
    const mockConditionBuilder = jest.fn().mockImplementation(() => ({
        build: jest.fn().mockResolvedValue({}),
    }));
    const mockFieldCondition = jest.fn();
    ```
3. Set up a test using this structure.
    
    1. Mock the data that’s necessary for your test scenario.
    2. Invoke your script's function, and provide mocked classes and variables.
    3. To make sure that the complete result is available, allow all validation functions to resolve.
    4. Verify the results.
    
    ```javascript
    // Mock the db.query method to return the desired value
    mockDb.query.mockResolvedValue([{ Id: '1', Name: 'Question 1' }]);
    
    // The scriptFunction returns an array containing a Promise
    const promiseArray = scriptFunction(mockEnv, mockRecord, mockDb, mockConditionBuilder, mockFieldCondition);
    
    // Wait for the Promise in the array to resolve
    const result = await Promise.all(promiseArray);
    
    // Assert the result is as expected
    expect(result).toEqual([{
        title: 'Inquiry Questions Added',
        status: 'success',
    }]);
    ```

- **[Example Test Suite for Life Sciences Custom Scripts](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_script_test_example.htm&release=264.0.0&type=5)**  
    This example provides a test suite for a custom script in Life Sciences Customer Engagement.