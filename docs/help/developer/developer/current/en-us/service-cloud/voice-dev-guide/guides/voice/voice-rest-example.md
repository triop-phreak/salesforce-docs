---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 999c8509734589b2a83959ecf52105f23a9007bd97e7c3ef7a9a014c6af84b08
title: Telephony Integration REST API Sample Code
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-rest-example.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d52536c6f3cbf9f824b5104398b5d1f9aec981af6b1a628f578b25174943aea7
products:
  - Service Cloud Voice
---

# Telephony Integration REST API Sample Code

The following JavaScript code sample performs the authorization process and then invokes the Voice API.

**note:** If enhanced domains aren’t enabled in your org, your URL format is different. For details, see My Domain URL Formats in Salesforce Help.

```javascript
const jwt = require('jsonwebtoken');
const SSM = require('aws-sdk/clients/ssm');
const uuid = require('uuid/v1');

// SCRT EndPoint Base example: https://MY_DOMAIN_NAME.my.salesforce-scrt.com/telephony/v1 
// Contact your admin to get the exact URL. This should have been configured as part 
// of the Salesforce Voice Setup.

const axios = require('axios').create({
    baseURL: "ScrtEndpointBase"
});

// Example function to retrieve privateKey parameter using Amazon Systems Manager 
async function getSSMParameterValue(paramName, withDecryption) {
    return await new Promise(resolve => {
        const ssm = new SSM();
        const query = {
            Names:  [paramName],
            WithDecryption: withDecryption
        };
        
        ssm.getParameters(query, (err, data) => {
            let paramValue = null;
            
            if (!err && data && data.Parameters && data.Parameters.length) {
                paramValue = data.Parameters[0].Value;
            }
            
            resolve(paramValue);
        });
    });
}

// Generate a JWT based on the specified parameters.
async function generateJWT(params) {
    const { privateKeyParamName, orgId, callCenterApiName, expiresIn } = params;
    // Retrieve privateKey from the param store
    const privateKey = await getSSMParameterValue(privateKeyParamName, true);
    const signOptions = {
        issuer: orgId,
        subject:  callCenterApiName,
        expiresIn:  expiresIn,
        algorithm:  'RS256',
        jwtid: uuid()
    };

    return jwt.sign({}, privateKey, signOptions);
}

// Function to Create VoiceCall 
async function createVoiceCall(fieldValues) {
    const generateJWTParams = {
        privateKeyParamName   : "YourPrivateKeyParamName",
        orgId                 : "YourSalesforceOrganizationId",
        callCenterApiName     : "YourSalesforceCallCenterAPIName",
        expiresIn             : "TokenExpiryTime"
    };
    
    const jwt = await generateJWT(generateJWTParams);
    
    var fieldValues = {
        "vendorCallKey":"5324881f-1e84-4367-8930-f69a74b30ca6",
        "callCenterApiName":"HVCC",
        "to":"8002345678",
        "from":"4081456688",
        "initiationMethod":"Inbound",
        "startTime":"2020-07-13T11:43:01Z",
        "participants":
            [{"participantKey":"+18033568299",
            "type": "END_USER"
            }]
    };
    
    const response = await axios.post('/voiceCalls', fieldValues, {
        headers: {
            'Authorization': 'Bearer ${jwt}',
            'Content-Type': 'application/json',
            'Telephony-Provider-Name': 'Amazon Connect'
        }
    })
    .then(response => { 
        return response;
    })
    .catch(error => {
        let context = {};
        if (error.response) {
            // The request was made and the server responded with 
            // a status code that falls out of the range of 2xx
            context = error.response.data;
        } else if (error.request) {
            // The request was made but no response was received
            context = error.request;
        } else {
            // Something happened in setting up the request that triggered an error
            context = error.message;
        }
         throw new Error('Error creating VoiceCall record');
    });

    return response.data;
}
```

Where `MY_DOMAIN_NAME` is a variable.

