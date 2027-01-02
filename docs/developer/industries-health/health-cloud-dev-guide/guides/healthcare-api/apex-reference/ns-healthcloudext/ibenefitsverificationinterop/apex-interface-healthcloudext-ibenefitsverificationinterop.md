---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: add5e50a6445506cf645b6b10dc4f1812622a7218ea4a5a85bb346c160397ac0
title: IBenefitsVerificationInterOp Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/ibenefitsverificationinterop/apex-interface-healthcloudext-ibenefitsverificationinterop.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-interface-healthcloudext-ibenefitsverificationinterop.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f425838c877e928ccfc6b82c304aa3fe9891d749c49288a2850932793b948da7
products:
  - Health
---

# IBenefitsVerificationInterOp Interface

Contains default Apex implementation for verification of benefits.

## Namespace

[HealthCloudExt](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

- **[IBenefitsVerificationInterOp Methods](#ibenefitsverificationinterop-methods)**

- **[IBenefitsVerificationInterOp Example Implementation](#ibenefitsverificationinterop-example-implementation)**

## IBenefitsVerificationInterOp Methods

The following are methods for `IBenefitsVerificationInterOp`.

- **[verifyBenefits(var1)](#verifybenefitsvar1)**


    Verifies the benefits.

### `verifyBenefits(var1)`

Verifies the benefits.

#### Signature

`public List<healthcloudext.BenefitsVerificationResponse> verifyBenefits(List<healthcloudext.BenefitsVerificationRequest> var1)`


#### Parameters

- _var1_

  - : Type: List\<[healthcloudext.BenefitsVerificationRequest](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/benefitsverificationrequest/apex-class-healthcloudext-benefitsverificationrequest.md#benefitsverificationrequest-class)>

#### Return Value

Type: List\<[healthcloudext.BenefitsVerificationResponse](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/benefitsverificationresponse/apex-class-healthcloudext-benefitsverificationresponse.md#benefitsverificationresponse-class)>

## IBenefitsVerificationInterOp Example Implementation

This is an example implementation of the `healthcloudext.IBenefitsVerificationInterOp` interface.



```apex

global class BenefitsVerificationInterImpl implements healthcloudext.IBenefitsVerificationInterOp {

     /*
      @Method Name: verifyBenefits
      @Param: List of BenefitsVerificationRequests
      @Desc: Method which will do external callout to get the benefits verification information and transform this information in the form of the BenefitsVerificationResponse
    */
    public List<healthcloudext.BenefitsVerificationResponse> verifyBenefits(List<healthcloudext.BenefitsVerificationRequest> request) {
        List<healthcloudext.BenefitsVerificationResponse> responses = new List<healthcloudext.BenefitsVerificationResponse>();

        // Customer code to perform external callout to retrieve benefits verification information and transform response
        return responses;
    }
}
```
