---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 498b4e311cac3000c4f9742ec27e5c58f61c94567d6fd39b8d17a1b0ea3eb737
title: Connect CircleCI to Your DevHub
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/ci/sfdx-dev-ci-circle-connect.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ci-circle-connect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3fc161ad7686346e23cd6cdf9e07313f029bfcc6c4023d3a7fcd24f5e9061d60
products:
  - Salesforce Platform
---

# Connect CircleCI to Your DevHub

Authorize CircleCI to push content to your Dev Hub org via a connected app.

1.  Make sure that you have Salesforce CLI installed. Check by running `sf version` and confirm that you see version information. If you don't have it installed, see [Install Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_install_cli.htm#sfdx_setup_install_cli).

2.  Confirm you can perform a JWT-based authorization from the directory containing your server.key file. Run the following command from the directory containing your server.key (replace _\<your_consumer_key\>_ and _\<your_username\>_ values where indicated).

    ```nolang
    sf org login jwt --client-id <your_consumer_key> --jwt-key-file server.key --username <your_username> --set-default-dev-hub
    ```

3.  [Fork](http://help.github.com/fork-a-repo/) the [sfdx-circleci repo](https://github.com/forcedotcom/sfdx-circleci) into your GitHub account using the **Fork** link at the top of the page.

4.  Create a local directory for this project and clone your forked repo locally into the new directory. Replace _\<git_username\>_ with your own GitHub username.

    ```nolang
    git clone https://github.com/<git_username>/sfdx-circleci.git
    ```

5.  Retrieve the generated consumer key from your JWT-Based Authorization connected app. From Setup, in the Quick Find box, enter `App`, and then select **App Manager**. Select **View** in the row-menu next to the connected app.

6.  In the CircleCI UI, you see a project named sfdx-circleci. In the project settings, store the consumer key in a CircleCI environment variable named `HUB_CONSUMER_KEY`. For more information, see the CircleCI documentation [Setting an Environment Variable in a Project](https://circleci.com/docs/env-vars/#setting-an-environment-variable-in-a-project).

7.  Store the username that you use to access your Dev Hub in a CircleCI environment variable named `HUB_SFDX_USER` using the CircleCI UI.

8.  Store the key and iv values from Encrypt Your Server Key in CircleCI environment variables named `DECRYPTION_KEY`and `DECRYPTION_IV`, respectively. When you finish setting the environment variables, your project screen looks like the following image.

    ![CircleCI project environment variables example.](https://developer.salesforce.com/media/sfdx-dev/circle_ci_env.png)

    **note:** In the directory containing your server.key file, use the command `rm server.key` to remove the server.key. Never store keys or certificates in a public place.

You’re ready to go! Now when you commit and push a change, your change kicks off a CircleCI build.

- Contribute to the repository – If you find any issues or opportunities for improving this repository, fix them! Feel free to contribute to this project, [fork](http://help.github.com/fork-a-repo/) this repository, and then change the content. After you make your changes, share them with the community by sending a pull request. See [How to send pull requests](http://help.github.com/send-pull-requests/) for more information about contributing to GitHub projects.
- Report issues – If you find any issues with this demo that you can't fix, feel free to report them in the [issues](https://github.com/forcedotcom/sfdx-circleci/issues) section of this repository.
