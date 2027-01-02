---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4a9010dd343a28bd676a9e778458c7c1d4ffb9c6f98c382746a8f3f7c4611a32
title: tsm customize
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/cli_customize.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/cli_customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 819d796eac23fc57b3a2f8ea959f53fdb9dbde0d240c450fe0a62cdb2ab0d67f
description: Reference for the tsm customize command to brand the Tableau Server browser experience.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# tsm customize

`tsm customize` 명령을 사용하여 Tableau Server 클라이언트 브라우저 환경의 디자인을 사용자 지정할 수 있습니다.

![Tableau Server 탐색 페이지입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/custom_namelogo.png)

| 로고 | 옵션 플래그 | 최소 크기/최대 크기(픽셀) | 권장 크기(픽셀) |
| --- | --- | --- | --- |
| **A** - 창 탭 로고 | 변경할 수 없음 | 변경할 수 없음 | 변경할 수 없음 |
| **B** - 서버 이름 | `--server-name` | 해당되지 않음 | 해당되지 않음 |
| **C** - 머리글 로고 | `--header-logo` | 최소 32 x 32, 최대 160 x 160 | 48 x 48 |
| **표시되지 않음** - 로그인 로고 | `--signin-logo` | 최대 3000 x 3000 |   |
| 머리글 로고/로그인 로고 | `--logo` | 최소 32 x 32, 최대 160 x 160 | 48 x 48 |
| **표시되지 않음** - 탐색 패널이 최소화되면 로고가 표시됩니다. | `--compact-logo` | 최대 32 x 32 | 32 x 32 |

사용하는 이미지 파일은 GIF, JPEG 또는 PNG 형식이어야 합니다.

머리글 및 로그인 페이지의 배경색은 같지 않습니다. 양쪽 위치에 동일한 이미지를 사용하는 경우(예를 들어 `--logo` 옵션을 사용하는 경우) 로고는 서버 인터페이스에 나타나는 위치에 따라 다르게 보일 수 있습니다.

재해 복구 계획의 일부로, Tableau Server에서 떨어진 안전한 위치에 사용자 지정 이미지 파일의 백업을 보관하는 것이 좋습니다. Tableau Server에 추가하는 이미지 파일은 클라이언트 파일 서비스에 의해 저장되고 다른 노드에 배포됩니다. 그러나 파일은 복구 가능한 형식으로 저장되지 않습니다. 자세한 내용은 [Tableau Server 클라이언트 파일 서비스](https://help.tableau.com/current/server-linux/ko-kr/server_process_cfs.htm)를 참조하십시오.

### 개요

`tsm customize [options] [global options]`

`customize` 명령을 실행한 후 다음 명령을 실행하여 변경 사항을 적용해야 합니다.

`tsm pending-changes apply`

### 옵션

**참고:** 경로 및 이미지 파일 이름에는 공백을 포함할 수 없습니다.

\--compact-logo "<path-to-logo>"

선택 사항입니다.

탐색 패널 크기가 최소화될 때 표시할 이미지 파일의 경로를 지정합니다. 최대(및 최적) 크기는 32 x 32픽셀입니다.

\--header-logo "<path-to-logo>"

선택 사항입니다.

머리글에만 표시할 이미지 파일의 경로를 지정합니다.

\--logo "<path-to-logo>"

선택 사항입니다.

머리글과 로그인 창에 표시할 단일 이미지 파일의 경로입니다.

\--restore-defaults

선택 사항입니다.

모든 사용자 지정 옵션을 기본 설치 상태로 재설정합니다.

\--server-name <server\_name>

선택 사항입니다.

브라우저 탭, 도구 설명 및 메시지에 나타나는 서버 이름입니다.

\--signin-logo "<path-to-logo>"

선택 사항입니다.

로그인 창에만 표시할 이미지 파일의 경로를 지정합니다.

## 전역 옵션

\-h, --help

선택 사항입니다.

명령 도움말을 보여 줍니다.

\-p, --password <password>

활성 상태인 세션이 없는 경우 필수 사항이며 `-u` 또는 `--username`과 함께 사용합니다.

`-u` 또는 `--username`에 지정된 사용자의 암호를 지정합니다.

암호에 공백 또는 특수 문자가 포함된 경우 암호를 따옴표로 묶습니다.

`--password 'my password'`

\-s, --server https://<hostname>:8850

선택 사항입니다.

Tableau 서비스 관리자에 대해 지정된 주소를 사용합니다. URL은 `https`로 시작하고 포트 8850을 포함하며 IP 주소가 아닌 서버 이름을 사용해야 합니다. 예: `https://<tsm_hostname>:8850`. 서버를 지정하지 않으면 `https://<localhost | dnsname>:8850`이 사용됩니다.

\--trust-admin-controller-cert

선택 사항입니다.

TSM 컨트롤러에서 자체 서명된 인증서를 신뢰하려면 이 플래그를 사용합니다. 인증서 신뢰 및 CLI 연결에 대한 자세한 내용은 [TSM 클라이언트 연결](https://help.tableau.com/current/server-linux/ko-kr/tsm_overview.htm#Connecti)을 참조하십시오.

\-u, --username <user>

활성 상태인 세션이 없는 경우 필수 사항이며 `-p` 또는 `--password`와 함께 사용합니다.

사용자 계정을 지정합니다. 이 옵션이 포함되어 있지 않으면 현재 로그인한 사용자의 자격 증명을 사용하여 명령이 실행됩니다.