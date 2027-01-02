---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e34c2e15826eaedca6399ddf114776c09a9a040d21d279984e1ecf631a05fb4d
title: "Error: No default dev hub found"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/troubleshoot/sfdx-dev-troubleshoot-devhub-error.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-troubleshoot-devhub-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 539748bb7abf2451514fc3f701e55ba13f5adb79024b20fa00a5b905f197e4b4
products:
  - Salesforce Platform
---

# Error: No default dev hub found

You see this error when you try to create a scratch org due to an authorization issue.

Let’s say you successfully authorize a Dev Hub org using the `--set-default-dev-hub` flag. The username associated with the org is your default Dev Hub username. You then successfully create a scratch org without using the `--target-dev-hub` flag. But when you try to create a scratch org another time using the same CLI command, you get this error:

```nolang
Error (1): No default dev hub found. Use -v or --target-dev-hub to specify an environment.
```

What happened?

**Answer**: You’re no longer in the directory where you ran the authorization command. The directory from which you use the `--set-default-dev-hub` flag matters.

If you run the authorization command from the root of your project directory, the `target-dev-hub` config variable is set locally. The value applies only when you run the command from the same project directory. If you change to a different directory and run `org create scratch`, the local setting of the default Dev Hub org no longer applies and you get an error.

Solve the problem by doing one of the following.

- Set `target-dev-hub` globally so that you can run `org create scratch` from any directory.

  ```nolang
  sf config set target-dev-hub=<devhubusername> --global
  ```

- Run `org create scratch` from the same project directory where you authorized your Dev Hub org.

- Use the `--target-dev-hub` flag with `org create scratch` to run it from any directory.

  ```nolang
  sf target-dev-hub --definition-file <file> --target-dev-hub <devhubusername> --alias my-scratch-org
  ```

- To check whether you’ve set configuration values globally or locally, use this command and check the Location column.

  ```nolang
  sf config list
  ```

**See Also**

- [How Salesforce Developer Experience (DX) Tooling Changes the Way You Work](https://developer.salesforce.com/docs/platform/sfdx-dev/intro/sfdx-dev-intro.md)
