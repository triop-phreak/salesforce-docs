---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 127f7eb8516c162f25b88312ec99e9aef3ec8d312448563655e20ee283e8f8ce
title: Promotion.DoWork Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/tpm-promotion.dowork/tpm-promotion.do.work.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-promotion.do.work.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 284e18c74634fcb82bfcd430c626865320a556189fd01bb97ebe576dac2c35ba
products:
  - Consumer Goods
---

# Promotion.DoWork Class

This APEX interface provides the capability to perform additional work once a promotion is completed and the related records are committed to the database. The transaction will be rolled back if there any any errors reported during the doWork execution.

## Namespace


```nolang
cgcloud
```

## Example Implementation


```nolang
global class MyAfterCommitWork implements cgcloud.TPM_Promotion.DoWork {

    // This method will be called after the promotion and related record
    // changes are committed to the database.
    // If any error is thrown during the execution of doWork, the transaction
    // will be rolled back
    global override void doWork() {
        system.debug('Im here!');
    }
}



cgcloud.TPM_Promotion tpmPromotion;

// Register the work to be performed after the commit
tpmPromotion.registerWork(new MyAfterCommitWork());
```

-   **[TPM_Promotion.DoWork Methods](#tpm_promotiondowork-methods)**  


## TPM_Promotion.DoWork Methods

The following are methods for `TPM_Promotion.DoWork`.

-   **[doWork](#dowork)**  


    Use this interface to append work to be executed after the Promotion and it’s related records are committed to the database.


### doWork

Use this interface to append work to be executed after the Promotion and it’s related records are committed to the database.

#### API Version

55

#### Signature

`global void doWork()`

