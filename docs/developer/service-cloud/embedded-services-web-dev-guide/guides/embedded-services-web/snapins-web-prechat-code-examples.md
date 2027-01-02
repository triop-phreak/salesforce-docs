---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 039e7453d1fd1d214cd9c48339febf183a64d181b78e81805dae975a5aa81ad9
title: Follow Pre-Chat Code Examples
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/embedded-services-web-dev-guide/guides/embedded-services-web/snapins-web-prechat-code-examples.md
canonical_url: https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-prechat-code-examples.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1908921144103409142f17b8c6c57665eb92204ada6d63e0716e1638a5e8268e
products:
  - Service Cloud
---



# Follow Pre-Chat Code Examples

During the pre-chat stage: find existing contacts, avoid attaching records to transcripts, attach a record to an existing field, or override a specific field in your org. These examples and more illustrate some common use cases for pre-chat code snippets.

**important:** The legacy chat product is in maintenance-only mode, and we won't continue to build new features. You can continue to use it, but we no longer recommend that you implement new chat channels. Instead, you can modernize your customer communication with [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time.


## Find contacts but don't create new ones

In this example, we don't want to create contact records — we only want to find them. To disable creation of a record, set `doCreate` to `false` for all the required fields for the record. This code disables a common default behavior of creating a contact record with each chat session.

```javascript
embedded_svc.settings.extraPrechatInfo = [{
  "entityFieldMaps": [{
    "doCreate":false,
    "doFind":true,
    "fieldName":"LastName",
    "isExactMatch":true,
    "label":"Last Name"
  }, {
    "doCreate":false,
    "doFind":true,
    "fieldName":"FirstName",
    "isExactMatch":true,
    "label":"First Name"
  }, {
    "doCreate":false,
    "doFind":true,
    "fieldName":"Email",
    "isExactMatch":true,
    "label":"Email"
  }],
  "entityName":"Contact"
}];
```

## Don’t attach records to the chat transcript

If you don’t want to attach contact records to the transcript, set `saveToTranscript` to an empty string.

```javascript
embedded_svc.settings.extraPrechatInfo = [{
  "entityFieldMaps": [{
    "doCreate":true,
    "doFind":true,
    "fieldName":"LastName",
    "isExactMatch":true,
    "label":"Last Name"
  }, {
    "doCreate":true,
    "doFind":true,
    "fieldName":"FirstName",
    "isExactMatch":true,
    "label":"First Name"
  }, {
    "doCreate":true,
    "doFind":true,
    "fieldName":"Email",
    "isExactMatch":true,
    "label":"Email"
  }],
  "entityName":"Contact", 
  "saveToTranscript": "" 
}];
```

## Attach a record to a custom field on the chat transcript

If you want to attach the created case or contact record to a custom field on the transcript, use `saveToTranscript`.

```javascript
embedded_svc.settings.extraPrechatInfo = [{
  "entityFieldMaps": [{
    "doCreate": true,
    "doFind": true,
    "fieldName": "LastName",
    "isExactMatch": true,
    "label": "Last Name"
  }, {
    "doCreate": true,
    "doFind": true,
    "fieldName": "FirstName",
    "isExactMatch": true,
    "label": "First Name"
  }, {
    "doCreate": true,
    "doFind": true,
    "fieldName": "Email",
    "isExactMatch": true,
    "label": "Email"
  }],
  "entityName": "Contact",
  "saveToTranscript": "customContact__c"
}];
```

## Don’t show the created record to the agent

If you don’t want to show the created record when the chat session starts, set `showOnCreate` to `false`.

```javascript
embedded_svc.settings.extraPrechatInfo = [{
  "entityFieldMaps": [{
    "doCreate": true,
    "doFind": true,
    "fieldName": "LastName",
    "isExactMatch": true,
    "label": "Last Name"
  }, {
    "doCreate": true,
    "doFind": true,
    "fieldName": "FirstName",
    "isExactMatch": true,
    "label": "First Name"
  }, {
    "doCreate": true,
    "doFind": true,
    "fieldName": "Email",
    "isExactMatch": true,
    "label": "Email"
  }],
  "entityName": "Contact",
  "showOnCreate": false
}];
```

## Override fields specified in your org’s setup

This example overrides the first name, last name, and subject passed in from the pre-chat form. To test this code, select the service scenario in your org’s setup and add this code to your snippet.

```javascript
embedded_svc.settings.extraPrechatFormDetails = [{
  "label": "First Name",
  "value": "John",
  "displayToAgent": true
}, {
  "label": "Last Name",
  "value": "Doe",
  "displayToAgent": true
}, {
  "label": "Email",
  "value": "john.doe@salesforce.com",
  "displayToAgent": true
}, {
  "label": "issue",
  "value": "Overriding your setup",
  "displayToAgent": true
}];

embedded_svc.settings.extraPrechatInfo = [{
  "entityName": "Contact",
  "showOnCreate": true,
  "linkToEntityName": "Case",
  "linkToEntityField": "ContactId",
  "saveToTranscript": "ContactId",
  "entityFieldMaps": [{
    "isExactMatch": true,
    "fieldName": "FirstName",
    "doCreate": true,
    "doFind": true,
    "label": "First Name"
  }, {
    "isExactMatch": true,
    "fieldName": "LastName",
    "doCreate": true,
    "doFind": true,
    "label": "Last Name"
  }, {
    "isExactMatch": true,
    "fieldName": "Email",
    "doCreate": true,
    "doFind": true,
    "label": "Email"
  }]
}, {
  "entityName": "Case",
  "showOnCreate": true,
  "saveToTranscript": "CaseId",
  "entityFieldMaps": [{
    "isExactMatch": false,
    "fieldName": "Subject",
    "doCreate": true,
    "doFind": false,
    "label": "issue"
  }, {
    "isExactMatch": false,
    "fieldName": "Status",
    "doCreate": true,
    "doFind": false,
    "label": "Status"
  }, {
    "isExactMatch": false,
    "fieldName": "Origin",
    "doCreate": true,
    "doFind": false,
    "label": "Origin"
  }]
}]
```

## Create a new record from a different Salesforce object

If your business needs a record from a Salesforce object that isn’t available in the standard scenarios, you can define the object in `extraPrechatInfo`. For example, you can create an account when a chat session starts.

```javascript
embedded_svc.settings.extraPrechatInfo = [{
  "entityName": "Contact",
  "entityFieldMaps": [{
    "isExactMatch": true,
    "fieldName": "FirstName",
    "doCreate": true,
    "doFind": true,
    "label": "firstName"
  }, {
    "isExactMatch": true,
    "fieldName": "LastName",
    "doCreate": true,
    "doFind": true,
    "label": "LastName"
  }, {
    "isExactMatch": true,
    "fieldName": "Email",
    "doCreate": true,
    "doFind": true,
    "label": "Email"
  }]
}, {
  "entityName": "Case",
  "entityFieldMaps": [{
    "isExactMatch": false,
    "fieldName": "Subject",
    "doCreate": true,
    "doFind": false,
    "label": "issue"
  }, {
    "isExactMatch": false,
    "fieldName": "Status",
    "doCreate": true,
    "doFind": false,
    "label": "Status"
  }, {
    "isExactMatch": false,
    "fieldName": "Origin",
    "doCreate": true,
    "doFind": false,
    "label": "Origin"
  }]
}, {
  "entityName": "Account",
  "entityFieldMaps": [{
    "isExactMatch": true,
    "fieldName": "Name",
    "doCreate": true,
    "doFind": true,
    "label": "LastName"
  }]
}];
embedded_svc.settings.extraPrechatFormDetails = [{
  "label": "firstName",
  "value": "John",
  "displayToAgent": true
}, {
  "label": "LastName",
  "value": "Doe",
  "displayToAgent": false
}, {
  "label": "Email",
  "value": "john.doe@salesforce.com",
  "displayToAgent": true
}, {
  "label": "issue",
  "value": "Do the work",
  "displayToAgent": true
}];
```

## Link to another Salesforce object

If you want to link the case record created by Embedded Chat to the account record you created from `extraPrechatInfo`, use `linkToEntityName` and `linkToEntityFieldName`.

```javascript
embedded_svc.settings.extraPrechatInfo = [{
  "entityName": "Account",
  "linkToEntityName": "Case",
  "linkToEntityField": "AccountId",
  "entityFieldMaps": [{
    "isExactMatch": true,
    "fieldName": "Name",
    "doCreate": true,
    "doFind": true,
    "label": "LastName"
  }]
}];

embedded_svc.settings.extraPrechatFormDetails = [{
  "label": "firstName",
  "value": "Jane",
  "displayToAgent": true
}, {
  "label": "LastName",
  "value": "Doe",
  "displayToAgent": false
}, {
  "label": "Email",
  "value": "jane.doe@gmail.com",
  "displayToAgent": true
}, {
  "label": "issue",
  "value": "Do the work",
  "displayToAgent": true
}];
```

## Don’t attach a contact to a case

If you don’t want the default link between a contact and a case, set `linkToEntityName` to an empty string.

```javascript
embedded_svc.settings.extraPrechatInfo = [{
  "entityFieldMaps": [{
    "doCreate": true,
    "doFind": true,
    "fieldName": "LastName",
    "isExactMatch": true,
    "label": "Last Name"
  }, {
    "doCreate": true,
    "doFind": true,
    "fieldName": "FirstName",
    "isExactMatch": true,
    "label": "First Name"
  }, {
    "doCreate": true,
    "doFind": true,
    "fieldName": "Email",
    "isExactMatch": true,
    "label": "Email"
  }],
  "entityName": "Contact",
  "linkToEntityName": ""
}];
```

## Disable pre-chat and pass along the user's name

If you want to avoid the pre-chat form but still have the user’s name show up in the Waiting state, you can:

1.  Find the object that contains `"label" : "First Name"`.
2.  Add a property `"name" : "FirstName"`.
3.  Set the value of the `"value"` property to the desired first name value. For example, `"value" : "Jane"`.

```javascript
embedded_svc.settings.extraPrechatFormDetails = [{
    "label":"First Name",
    "name":"FirstName",
    "value":"Jane",
    "displayToAgent":true
}, {
    "label":"Last Name",
    "value":"Doe",
    "displayToAgent":true
}, {
    "label":"Email",
    "value":"jane.doe@salesforce.com",
    "displayToAgent":true
}, {
    "label":"issue",
    "value":"Sales forecasts",
    "displayToAgent":true
}]; 

embedded_svc.settings.extraPrechatInfo = [{
    "entityName":"Contact",
    "showOnCreate":true,
    "linkToEntityName":"Case",
    "linkToEntityField":"ContactId",
    "saveToTranscript":"ContactId",
    "entityFieldMaps": [{
        "isExactMatch":true,
        "fieldName":"FirstName",
        "doCreate":true,
        "doFind":true,
        "label":"First Name"
    }, {
        "isExactMatch":true,
        "fieldName":"LastName",
        "doCreate":true,
        "doFind":true,
        "label":"Last Name"
    }, {
        "isExactMatch":true,
        "fieldName":"Email",
        "doCreate":true,
        "doFind":true,
        "label":"Email"
    }]
}, {
    "entityName":"Case",
    "showOnCreate":true,
    "saveToTranscript":"CaseId",
    "entityFieldMaps": [{
        "isExactMatch":false,
        "fieldName":"Subject",
        "doCreate":true,
        "doFind":false,
        "label":"issue"
      }, {
        "isExactMatch":false,
        "fieldName":"Status",
        "doCreate":true,
        "doFind":false,
        "label":"Status"
      }, {
        "isExactMatch":false,
        "fieldName":"Origin",
        "doCreate":true,
        "doFind":false,
        "label":"Origin"
    }]
}];
```

## Set custom fields on the transcript object

If you want to set custom fields on the transcript object, pass those fields in as transcript fields in `prechatFormDetails`. This code assumes you created a custom field called `CartValue` on the chat transcript object.

```javascript
embedded_svc.settings.extraPrechatFormDetails = [{  
    "label":"CartValue",
    "value":”200”,
    "transcriptFields":[ "CartValue__c" ],
    "displayToAgent":true
}];
```

## Save pre-chat form values into a custom field on the transcript object

If you want to save dynamic values from the pre-chat form directly into a custom field in the transcript object, you can:

1.  Create a custom field on the transcript object (for example, `LastName__c`).

    **tip:** For the transcript field, the following data types work best: text, number, email, checkbox, and phone.

2.  Pass the transcript fields in the extra pre-chat form details without passing the value property.

The value is calculated from the pre-chat form and saved into the custom field.

```javascript
embedded_svc.settings.extraPrechatFormDetails = [{"label":"Last Name", "transcriptFields": ["LastName__c"]}]; 
```

**note:** We don’t support passing pre-chat form values to standard transcript fields.

