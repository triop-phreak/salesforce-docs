---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3c173bde6a654ffef838cda43c5b64f3aedf98757b61d67eea084bcbe059fd7b
title: Renew Self-Managed Omni Gateway Registration
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/gateway-renew-certificate.md
canonical_url: https://docs.mulesoft.com/gateway/latest/gateway-renew-certificate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f7e088a560e087d46c61e0f0adcdcd843ded886274dbb11ebf728580d511e206
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.15"
latest: true
---
---
product: Omni Gateway
version: 1.15
is-latest-version: true
---

# Renew Self-Managed Omni Gateway Registration

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Omni Gateway uses a managed PKI certificate to communicate with Anypoint Platform. This certificate
is generated when you register Omni Gateway in either Connected Mode or Local Mode. Updating the
certificate ensures the continued operation of your applications.

You update a certificate by renewing registration via the `flexctl registration renew` command.

- The `renew` command renews an existing Omni Gateway registration with Runtime Manager.

- For authentication, you run the `renew` command with either user credentials or with connected app
  credentials. Authentication with user credentials requires the `--username` and `--password`
  flags. Authentication with connected app credentials requires the `--client-id` and
  `--client-secret` flags.

You verify the renewal process via the `flexctl registration inspect` command.

- The `inspect` command extracts registration information you can use to verify whether the `renew`
  command was successful.

- You can also use the `inspect` command to first determine if renewing registration is actually
  required. The `inspect` command returns the certificate expiration date.

- You can verify (inspect) renewal by using the default method, or you can specify your existing
  registration file. If you run the `inspect` command without flags, the command inspects
  registration status by using the default method.

To avoid disruptions:

1.  [Download the latest version of Omni Gateway.](#before-you-begin)

2.  Renew your Omni Gateway registration.

    Choose one of two methods:

    - [Anypoint Platform User Credentials](#renew-with-user-password)

    - [Connected App Credentials](#renew-with-conn-app)

3.  Verify the success of the renewal process.

    Choose one of two methods:

    - [Default Method](#inspect-with-custom-url)

    - [Registration File](#inspect-with-reg-file)

## Before You Begin

To invoke the registration renewal `flexctl` command, download the latest version of Omni Gateway.
You don’t need to register and run this version of the gateway.

- [Downloading Omni Gateway](https://docs.mulesoft.com/gateway/latest/install)

## Renew Registration with Anypoint Platform User Credentials

1.  Create a new directory called `flex-renew-registration` (or similar). You run the `renew`
    command in this new directory. The command creates a new registration file.

    > [!NOTE] Registration renewal fails if the `renew` command is run in a directory containing an
    > existing registration file.

2.  Use the following command:

    - Linux

    - Docker

    - Podman

    ```ssh
    flexctl registration renew --username=<your-username> --password=<your-password> \
     <path-to-registration-file>
    ```

    Replace `<your-username>` and `<your-password>` with Anypoint Platform user credentials.

    Replace `<path-to-registration-file>` with the path and filename of the existing
    `registration.yaml` file.

    Use `sudo` if you encounter file permission issues when running this command.

    To update environment URLs in your registration file, such as the metering environment URL, use
    the `--update-urls=true` flag.

    For Omni Gateway running in a container, invoke `renew` as part of the container `run` command.

    ```ssh
    docker run --entrypoint flexctl \
    -v "$(pwd)":/renew \
    -v <path-to-registration-directory>:/registration \
    -u $UID mulesoft/flex-gateway \
    registration renew \
    --username=<your-username> \
    --password=<your-password> \
    --output-directory=/renew \
    <path-to-registration-file-in-container>
    ```

    Replace `<your-username>` and `<your-password>` with Anypoint Platform user credentials.

    Replace `<path-to-registration-file-in-container>` with the path and filename of the existing
    `registration.yaml` file. You must specify the file in the container file system, which in this
    case is `/registration/registration.yaml`.

    To update environment URLs in your registration file, such as the metering environment URL, use
    the `--update-urls=true` flag.

    As an example, if `/home/user/flex/registration.yaml` contains your current registration file,
    navigate to `/home/user/flex/` and run the following command with your Anypoint Platform
    credentials:

    ```ssh
    docker run --entrypoint flexctl \
    -u $UID -v "$(pwd)":/registration  \
    mulesoft/flex-gateway \
    registration renew \
    --username=<your-username> \
    --password=<your-password> \
    --output-directory=/registration/new \
    /registration/registration.yaml
    ```

    The command creates a new registration file: `/home/user/flex/new/registration.yaml`.

    For Omni Gateway running in a container, invoke `renew` as part of the container `run` command.

    ```ssh
    podman run --entrypoint flexctl --userns=keep-id \
    -v "$(pwd)":/renew:Z \
    -v <path-to-registration-directory>:/registration:Z \
    -u $UID docker.io/mulesoft/flex-gateway \
    registration renew \
    --username=<your-username> \
    --password=<your-password> \
    --output-directory=/renew \
    <path-to-registration-file-in-container>
    ```

    Replace `<your-username>` and `<your-password>` with Anypoint Platform user credentials.

    Replace `<path-to-registration-file-in-container>` with the path and filename of the existing
    `registration.yaml` file. You must specify the file in the container file system, which in this
    case is `/registration/registration.yaml`.

    To update environment URLs in your registration file, such as the metering environment URL, use
    the `--update-urls=true` flag.

    > [!NOTE] Disable MFA for your Anypoint Platform account prior to running the `renew` command
    > with user credentials.

3.  Run the command.

    The output should include the message:

    ```text
    Registration renewal completed
    ```

4.  Copy the newly created registration file to the runtime registration file location. For example:

    `/usr/local/share/mulesoft/flex-gateway/conf.d/registration.yaml`

5.  Restart the Omni Gateway replica if one is already running.

## Renew Registration with Connected App Credentials

1.  If you don’t have a username or password for Anypoint Platform, you can
    [configure a connected app](https://docs.mulesoft.com/access-management/connected-apps-developers#create-a-connected-app)
    via Anypoint Access Management.

    1.  Include the following scopes:

        - Read Servers

        - Manage Servers

        - View Organization

    2.  Save the **Id** and **Secret** of the connected app you configure, then use these
        credentials in the `renew` command.

2.  Create a new directory called `flex-renew-registration` (or similar). You run the `renew`
    command in this new directory. The command creates a new registration file.

    > [!NOTE] Registration renewal fails if the `renew` command is run in a directory containing an
    > existing registration file.

3.  Use the following command:

    - Linux

    - Docker

    - Podman

    ```ssh
    flexctl registration renew --client-id=<your-client-id> --client-secret=<your-client-secret> \
     <path-to-registration-file>
    ```

    Replace `<your-client-id>` and `<your-client-secret>` with the connected app credentials.

    Replace `<path-to-registration-file>` with the path and filename of the existing
    `registration.yaml` file.

    Use `sudo` if you encounter file permission issues when running this command.

    To update environment URLs in your registration file, such as the metering environment URL, use
    the `--update-urls=true` flag.

    For Omni Gateway running in a container, invoke `renew` as part of the container `run` command.

    ```ssh
    docker run --entrypoint flexctl \
    -v "$(pwd)":/renew \
    -v <path-to-registration-directory>:/registration \
    -u $UID mulesoft/flex-gateway \
    registration renew \
    --client-id=<your-client-id> \
    --client-secret=<your-client-secret> \
    --output-directory=/renew \
    <path-to-registration-file-in-container>
    ```

    Replace `<your-client-id>` and `<your-client-secret>` with the connected app credentials.

    Replace `<path-to-registration-file-in-container>` with the path and filename of the existing
    `registration.yaml` file. You must specify the file in the container file system, which in this
    case is `/registration/registration.yaml`.

    To update environment URLs in your registration file, such as the metering environment URL, use
    the `--update-urls=true` flag.

    As an example, if `/home/user/flex/registration.yaml` contains your current registration file,
    navigate to `/home/user/flex/` and run the following command with your connected app
    credentials:

    ```ssh
    docker run --entrypoint flexctl \
    -u $UID -v "$(pwd)":/registration  \
    mulesoft/flex-gateway \
    registration renew \
    --client-id=<your-client-id> \
    --client-secret=<your-client-secret> \
    --output-directory=/registration/new \
    /registration/registration.yaml
    ```

    The command creates a new registration file: `/home/user/flex/new/registration.yaml`.

    For Omni Gateway running in a container, invoke `renew` as part of the container `run` command.

    ```ssh
    podman run --entrypoint flexctl --userns=keep-id \
    -v "$(pwd)":/renew:Z \
    -v <path-to-registration-directory>:/registration:Z \
    -u $UID docker.io/mulesoft/flex-gateway \
    registration renew \
    --client-id=<your-client-id> \
    --client-secret=<your-client-secret> \
    --output-directory=/renew \
    <path-to-registration-file-in-container>
    ```

    Replace `<your-client-id>` and `<your-client-secret>` with the connected app credentials.

    Replace `<path-to-registration-file-in-container>` with the path and filename of the existing
    `registration.yaml` file. You must specify the file in the container file system, which in this
    case is `/registration/registration.yaml`.

    To update environment URLs in your registration file, such as the metering environment URL, use
    the `--update-urls=true` flag.

4.  Run the command.

    The output should include the message:

    ```text
    Registration renewal completed
    ```

5.  Copy the newly created registration file to the runtime registration file location. For example:

    `/usr/local/share/mulesoft/flex-gateway/conf.d/registration.yaml`

6.  Restart the Omni Gateway replica if one is already running.

## Verify Registration Status with the Default Method

To inspect a registration, run the following command:

- Linux

- Docker

- Podman

```ssh
flexctl registration inspect
```

Use `sudo` if you encounter file permission issues when running this command.

For Omni Gateway running in a container, run `inspect` as part of the container `exec` command.
Replace `<container-name-or-id>` with the running container reference.

```ssh
docker exec -u $UID <container-name-or-id> flexctl registration inspect
```

For Omni Gateway running in a container, run `inspect` as part of the container `exec` command.
Replace `<container-name-or-id>` with the running container reference.

```ssh
podman exec -u $UID <container-name-or-id> flexctl registration inspect
```

The output should include the date of certificate expiration. For example:

```text
{“expiration_date”: “2025-09-25 19:27:32 +0000 UTC”}
```

## Verify Registration Status with a Registration File

You can inspect a registration by extracting the information from your `registration.yaml` file.
Specify the path and filename.

To inspect a registration, run the following command:

- Linux

- Docker

- Podman

```ssh
flexctl registration inspect --file=<path-to-registration-file>
```

Use `sudo` if you encounter file permission issues when running this command.

For Omni Gateway running in a container, invoke `inspect` as part of the container `run` command.

```ssh
docker run --entrypoint flexctl \
-v <path-to-registration-directory>:/registration \
-u $UID mulesoft/flex-gateway \
registration inspect --file=<path-to-registration-file>
```

For Omni Gateway running in a container, invoke `inspect` as part of the container `run` command.

```ssh
podman run --entrypoint flexctl --userns=keep-id \
-v <path-to-registration-directory>:/registration:Z \
-u $UID docker.io/mulesoft/flex-gateway \
registration inspect --file=<path-to-registration-file>
```

The output should include the date of certificate expiration:

```text
{“expiration_date”: “2025-09-25 19:27:32 +0000 UTC”}
```

As an example, if your current directory contains the registration file, run the following command:

```ssh
docker run --entrypoint flexctl \
-v "$(pwd)":/registration \
-u $UID mulesoft/flex-gateway \
registration inspect --file=/registration/registration.yaml
```

## Renew Registration for Omni Gateway Running in Kubernetes

The following example describes a scenario where Omni Gateway is installed in a `gateway` namespace
with an `ingress` release name, and where registration is stored in the Kubernetes database.

1.  Recover the `registration.yaml` file with the following `kubectl` command:

    ```ssh
    kubectl -n gateway get secret "$(kubectl -n gateway get deployment ingress -o=jsonpath='{.spec.template.spec.volumes[?(@.name=="registration")].secret.secretName}')" -o=jsonpath='{.data.registration\.yaml}' | base64 --decode > registration.yaml
    ```

    The command stores the registration file in `./registration.yaml`.

2.  Run the `flexctl registration renew` command, as described for Docker in previous sections:

    - [Renew with Anypoint Platform User Credentials](#renew-with-user-password)

    - [Renew with Connected App Credentials](#renew-with-conn-app)

3.  Upgrade Omni Gateway with the following `helm` command:

    ```ssh
    helm get values -n gateway ingress > values.yaml \
    && helm upgrade -n gateway ingress flex-gateway/flex-gateway --wait -f values.yaml --set-file registration.content=new/registration.yaml
    ```

## Get Help with the Renewal and Verification Commands

You can run the following `help` commands for information about usage:

- Renewal

  - Linux

  - Docker

  - Podman

  ```ssh
  flexctl registration renew --help
  ```

  Use `sudo` if you encounter file permission issues when running this command.

  For Omni Gateway running in a container, invoke `help` as part of the container `run` command.

  ```ssh
  docker run --entrypoint flexctl mulesoft/flex-gateway registration renew --help
  ```

  For Omni Gateway running in a container, invoke `help` as part of the container `run` command.

  ```ssh
  podman run --entrypoint flexctl docker.io/mulesoft/flex-gateway registration renew --help
  ```

- Verification

  - Linux

  - Docker

  - Podman

  ```ssh
  flexctl registration inspect --help
  ```

  Use `sudo` if you encounter file permission issues when running this command.

  For Omni Gateway running in a container, invoke `help` as part of the container `run` command.

  ```ssh
  docker run --entrypoint flexctl mulesoft/flex-gateway registration inspect --help
  ```

  For Omni Gateway running in a container, invoke `help` as part of the container `run` command.

  ```ssh
  podman run --entrypoint flexctl docker.io/mulesoft/flex-gateway registration inspect --help
  ```

## Renew an Expired Registration

Attempting to run Omni Gateway with an expired certificate in Connected Mode results in the
following:

- New replicas fail to download API configurations from Anypoint Platform, thereby becoming
  unusable. Existing clusters fail to reload.

- Logs and metrics fail to upload to Anypoint Platform. Troubleshooting using Anypoint Platform is
  not possible.

- Metering information fails to upload to Anypoint Platform. MuleSoft is unable to collect or report
  usage metrics.

Attempting to run Omni Gateway with an expired certificate in Local Mode results in the following:

- Metering information fails to upload to Anypoint Platform. MuleSoft is unable to collect or report
  usage metrics.

If a certificate expires, you can still invoke `flexctl registration renew`, which updates the
expired certificate.

## See Also

- [Downloading Omni Gateway](https://docs.mulesoft.com/gateway/latest/install)

- [Registering and Running Omni Gateway in Connected Mode](https://docs.mulesoft.com/gateway/latest/conn-reg-run)

- [Registering and Running Omni Gateway in Local Mode](https://docs.mulesoft.com/gateway/latest/local-reg-run)
