---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db69b739065527493cddf6f56d7e4ef9daf50a7bb1e56761792fbea6a0fb00fa
title: Example Test Suite for Life Sciences Custom Scripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_script_test_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_script_test_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5354f683a7cbb08485220c9b47f949bcb2884b98a954c7067e835480f3198e12
description: This example provides a test suite for a custom script in Life Sciences Customer Engagement.
products:
  - Life Sciences
release: "264"
---
# Example Test Suite for Life Sciences Custom Scripts

This example provides a test suite for a custom script in Life Sciences Customer Engagement.

This example Jest test suite is designed to test the example custom script in [Best Practices for Life Sciences Custom Scripts](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_best_practices.htm&release=264.0.0&type=5 "Follow these best practices when you create custom scripts for Life Sciences Customer Engagement.").

```
import fs from 'fs';
import path from 'path';

// Load the script
const scriptContent = fs.readFileSync(path.resolve(__dirname, '../inquiryQuestionsValidation.js'));
const scriptFunction = new Function('env', 'record', 'db', 'ConditionBuilder', 'FieldCondition', `return ${scriptContent.toString()}`);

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


describe('inquiryQuestionsValidation', () => {
    
    beforeEach(() => {
        // Clear all mocks and reset modules to ensure a clean state
        jest.clearAllMocks();
    });

    test('should return Inquiry Questions Added when there are inquiry questions', async () => {
        // Mock the db.query method to return the desired value
        mockDb.query.mockResolvedValue([{ Id: '1', Name: 'Question 1' }]);
        
        // The scriptFunction returns an array containing a Promise
        const promiseArray = scriptFunction(mockEnv, mockRecord, mockDb, mockConditionBuilder, mockFieldCondition);
        
        // Wait for the Promise in the array to resolve
        const result = await Promise.all(promiseArray);
        
        // Assert that the result is as expected
        expect(result).toEqual([{
            title: 'Inquiry Questions Added',
            status: 'success',
        }]);
    });

    test('should return No Inquiry Questions Found when there are no inquiry questions', async () => {
        // Mock the db.query method to return the desired value
        mockDb.query.mockResolvedValue([]);
        
        // The scriptFunction returns an array containing a Promise
        const promiseArray = scriptFunction(mockEnv, mockRecord, mockDb, mockConditionBuilder, mockFieldCondition);
        
        // Wait for the Promise in the array to resolve
        const result = await Promise.all(promiseArray);
        
        // Assert that the result is as expected
        expect(result).toEqual([{
            title: 'No Inquiry Questions Found',
            status: 'error',
        }]);
    });

    test('should return Caught Exception During Inquiry Questions Validation when there is an error', async () => {
        // Mock the db.query method to return the desired value
        mockDb.query.mockRejectedValue(new Error('Error'));
        
        // The scriptFunction returns an array containing a Promise
        const promiseArray = scriptFunction(mockEnv, mockRecord, mockDb, mockConditionBuilder, mockFieldCondition);
        
        // Wait for the Promise in the array to resolve
        const result = await Promise.all(promiseArray);
        
        // Assert that the result is as expected
        expect(result).toEqual([{
            title: 'Caught Exception During Inquiry Questions Validation',
            status: 'error',
        }]);
    });

});
```