---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed17e42a797df56da4fd32ff95b877dc61a8e68666710a6ea0ff9c80c680ab33
title: VPL360_NewUserRegistration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/comms-t-vpl360-newuserregistration.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-newuserregistration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5815055471e5ade9af2580012c9c23922e9cc8fef4778dc4adaf89b5beee192e
products:
  - Media
---

# VPL360_NewUserRegistration

This Integration Procedure gets the user details from the form and performs various steps to create the user.

-   Checks if the email ID is already associated with an active user.

-   Creates a consumer account and returns the account ID.

-   Creates a customer community user and returns the user ID.

-   Assigns a vlocity_cmt license to the customer (if a license is available) and reports the result in the license assignment parameter.

-   Signs in as the newly created user ad


1.  Checks if the email ID is already associated with an active user.

2.  Creates a consumer account and returns the account ID.

3.  Creates a customer community user and returns the user ID.

4.  Assigns a vlocity_cmt license to the customer (if a license is available) and reports the result in the license assignment parameter.

5.  Signs in as the newly created user and returns the session details in the sign in parameters.


If any error occurs during user creation, all the actions are rolled back.

## Sample Input


```nolang
{
	"Email": "jsmith@example.com",
	"FirstName": "Joan",
	"LastName": "Smith",
	"Password": "Nov2020!",
	"ConfirmPassword": "Nov2020!"
}	

```

|Parameter|Required/Optional|
|---------|-----------------|
|ConfirmPassword|Required|
|Email|Required|
|FirstName|Required|
|LastName|Required|
|Password|Required|

## Sample Output


```nolang
{
	"LicenseAssignment": true,
	"accId": "0014W00002AFmxqQAD",
	"encryptedAccountId": "r_1-6GWCMN7yKTyETgAU7SD3CrnyKaU9teXYG0sddUk.mCCshe4i5uuR8xbgPGaqq4Ez-aT-JIwLrRFmYrB5hf_iVt9DoIEiRqexv6ouT6Rz",
	"isDuplicateEmail": false,
	"userId": "0054W00000CS3BuQAL",
	"DoSignIn": {
		"msg": "Login Succesfull",
		"redirectUrl": "https://subscriber360qe1-1747625e2b9-17592236fb9.f…K5FcG4TQNhDKnspp0_QqsSSBzRmMAmCMCleCI&untethered="
	}
}

```

## Called By

-   Flows:


    -   Web shop: User Registration

-   Components:


    -   LWC: vplS360AccountSignup.js


## Calls

-   Remote Action: DuplicateEmailCheck


    -   Class: MediaCmexAppHandler

    -   Method: checkDuplicateEmail

-   Remote Action: createCustomerCommunityUser


    -   Class: MediaCmexAppHandler

    -   Method: createCustomerCommunityUser

-   Remote Action: createCustomerCommunityUser


    -   Class: MediaCmexAppHandler

    -   Method: assignPackageLicense

-   Remote Action: createCustomerCommunityUser


    -   Class: MediaCmexAppHandler

    -   Method: doSignIn


