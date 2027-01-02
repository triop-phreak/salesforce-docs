---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6aa45ec81fc08d084d00b77ee93346944c39ed864693f80a71d3dbaa6b713e3
title: Configure Your Environment for CircleCI
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/ci/sfdx-dev-ci-circle-config-env.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ci-circle-config-env.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a83d473969f6cf83636b0fa96e9da7257d048767428c71e174a3774426961e26
products:
  - Salesforce Platform
---

# Configure Your Environment for CircleCI

Before integrating your existing CircleCI framework, configure your Dev Hub org and CircleCI project.

1.  Set up your GitHub repository with CircleCI. You can follow the [sign-up steps on the CircleCI website](https://circleci.com/docs/first-steps/) to access your code on GitHub.

2.  [Install the Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_install_cli.htm), if you haven’t already.

3.  Follow [Authorize an Org Using the JWT Flow](https://developer.salesforce.com/docs/platform/sfdx-dev/auth/sfdx-dev-auth-jwt-flow.md#authorize-an-org-using-the-jwt-flow) for your Dev Hub org, if you haven’t already.

4.  Encrypt your server key.


    1.  First, generate a key and initialization vector (iv) to encrypt your server.key file locally. CircleCI uses the key and iv to decrypt your server key in the build environment.

        Run the following command in the directory containing your server.key file. For the _\<passphrase\>_ value, enter a word of your own choosing to create a unique key.

        ```nolang
        openssl enc -aes-256-cbc -k <passphrase> -P -md sha1 -nosalt
        ```

        The key and iv value display in the output.

        ```nolang
        key=****24B2
        iv =****DA58
        ```

    2.  Note the key and iv values, you need them later.

    3.  Encrypt the server.key file using the newly generated key and iv values. Run the following command in the directory containing your server.key file, replacing _\<key\>_ and _\<iv\>_ with the values from the previous step.

        ```nolang
        openssl enc -nosalt -aes-256-cbc -in server.key -out server.key.enc -base64 -K <key> -iv <iv>
        ```

        **note:** Use the key and iv values only once, and don't use them to encrypt more than the server.key. While you can reuse this pair to encrypt other things, it is considered a security violation to do so.

        You generate a new key and iv value every time you run the command in step a. In other words, you can't regenerate the same pair. If you lose these values you must generate new ones and encrypt again.

Next, you’ll store the key, iv, and contents of server.key.enc as protected environment variables in the CircleCI UI. These values are considered secret, so take the appropriate precautions to protect them.
