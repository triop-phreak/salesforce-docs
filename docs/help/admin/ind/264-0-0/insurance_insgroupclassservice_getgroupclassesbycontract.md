---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b77bba93515cc97b8b89835dfe590bdbe1cc201ee04a027416256753167bf03
title: InsGroupClassService:getGroupClassesByContract
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insgroupclassservice_getgroupclassesbycontract.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insgroupclassservice_getgroupclassesbycontract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68eec254d2f6df1984c998cbdc41098a091af1d7646d371cc46c5c54f09ff0a0
description: ​Use this service to get a list of eligible plans with the contractId that’s provided as input, and a list of eligible plans for the GroupclassId that’s provided as input.​
products:
  - Insurance
release: "264"
---
# InsGroupClassService:getGroupClassesByContract

​Use this service to get a list of eligible plans with the `contractId` that’s provided as input, and a list of eligible plans for the GroupclassId that’s provided as input.​

Class: `InsGroupClassService`

Method: `getGroupClassesByAccount`

## How It Works

1. The service takes `contractId` and `groupClassId` as input.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note It is mandatory to provide `contractId`, but `groupClassId` is optional.
2. It then validates the input data to verify that the provided `contractId` and `groupClassId` are valid.
3. If only `contractId` is provided, the service retrieves all eligible plans with coverages and all valid group classes along with eligible plans for each valid group class.
4. If `groupClassId` is also provided along with `contractId`, the service retrieves all the eligible plans for the provided `groupClassId`.

## Input Options

 
| Input | Description |
| --- | --- |
| contractId | Id of the contract group plan |
| groupClassId | Id of the group class |

## Input JSON

Here's the sample input JSON when only `contractId` is provided as input:

```json
{    

      "contractId":"001B000001UGEaRIAX"

}
```

## Output JSON

Here's the sample output JSON when only `contractId` is provided as input:

```json
{

"accountId": "800RN000000jc0JYAQ",
"eligiblePlans":

[
                             {
                                 "Id":"0rgRN000000030fYTT",
                                 "Name":"Vision Standard",
                                 "Type":"Vision",
                                 "childPlans":[
                                                            {
                                                                "value": "0rgDC000000000RYAQ",
                                                                "IsOptional": false,
                                                                "name": "MandatoryCoverage"
                                                            }
                                                      ]
                           },
                           {
                              "Id":"0rgRN000000030fYTS",
                              "Name":"Medical Standard",
                              "Type":"Medical",
                              "childPlans":[
                                                        {
                                                             "value": "0rgDC000000000RYAR",
                                                             "IsOptional": false,
                                                             "name": "MandatoryCoverage"
                                                        },
                                                        {
                                                             "value": "0rgDC000000000RYAT",
                                                             "IsOptional": true,
                                                             "name": "OptionalCoverage"
                                                        }
                                                  ]
                         }
 ],
"groupClasses":

[         

        {

                    "Id":"0rERN000000004Y2PN",
                    "Name":"Employees",
                     "Code":"Employees"

        },

         {


"Id":"0rERN000000004Y2AQ",
"Name":"Executives",
"Code":"Executives",
"eligiblePlans":

 [

{
      "Id":"0rgRN000000030fYAA",
      "Name":"Dental Premium",
      "Type":"Dental",
      "childPlans":

       [

{
     "value": "0rgDC000000000RYAR",
     "IsOptional": false,
     "name": "MandatoryCoverage"
},
{
     "value": "0rgDC000000000RYAT",
     "IsOptional": true,
     "name": "OptionalCoverage"
}

     ]
}

 ] //eligible plans node

  }

] // groupclasses node

}
```

## Input JSON

Here's the sample input JSON when both `contractId` and `groupClassId` are provided as input:

```json
{
    "contractId":"001B000001UGEaRIAX",
    "groupClassId":"0rERN000000004Y2AQ"
}
```

## Output JSON

Here's the sample output JSON when both `contractId` and `groupClassId`are provided as input:

```json
{
          "accountId": "800RN000000jc0JYAQ",
          "eligiblePlans":[
                                           {

"Id":"0rgRN000000030fYTT",
"Name":"Vision Standard",
"Type":"Vision",
"childPlans":

   [

{
"value": "0rgDC000000000RYAQ",
"IsOptional": false,
"name": "MandatoryCoverage"
}

   ]

 },
{


"Id":"0rgRN000000030fYTS",
"Name":"Medical Standard",
"Type":"Medical",
"childPlans":[


{
"value": "0rgDC000000000RYAR",
"IsOptional": false,
"name": "MandatoryCoverage"
},
{
"value": "0rgDC000000000RYAT",
"IsOptional": true,
"name": "OptionalCoverage"
}

 ]

 }

], // eligible plans node

       "groupClasses":[

{

"Id":"0rERN000000004Y2AQ",
"Name":"Executives",
"Code":"Executives",
"eligiblePlans":[


{
"Id":"0rgRN000000030fYAA",
"Name":"Dental Premium",
"Type":"Dental",
"childPlans":[
{
"value": "0rgDC000000000RYAR",
"IsOptional": false,
"name": "MandatoryCoverage"
},
{
"value": "0rgDC000000000RYAT",
"IsOptional": true,
"name": "OptionalCoverage"
}

                         ]

}

]

}
```

## Output JSON

Here's the sample output JSON with errors:

```json
{
   "errors" : [
                        {
                              "error":"Specify a valid ContractID",
                             "contractId":"001B000001UGEaRIAX"
                        }
   ]
}
```