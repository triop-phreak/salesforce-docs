---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 270dd7da23c0e3430cb03bc529c8a8a7ae3fa918afdfd3ab3834ff8270989b52
title: ATRDiag.exe 명령줄 참조
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/atrdiag.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/atrdiag.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 95c9dc0b650ad6c473de16b428fd5d9c8ff9c07e82b9ccc55b17d74ae7a7002f
description: Command-line reference for ATRDiag.exe to manage login-based and ATR licensing issues.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# ATRDiag.exe 명령줄 참조

ATRDiag 명령줄 유틸리티를 사용하여 로그인 기반 라이선스 관리 및 ATR(Authorization to Run) 기능과 관련된 라이선싱 문제를 관리할 수 있습니다.

## 개요

`ATRDiag -dumpATR -showAll -showVerbose -product ["Tableau Desktop"]["Tableau Prep"]["Tableau Server"]`

`-subProduct {subProduct} -version {version} -setVersion {version}`

`-container -serverDataPath {path}`

`-log [Trace][Debug][Info][Warn][Error][Fatal][Off] -status -deleteAllATRs`

`-deleteInvalidATRs -deleteATR {atrIdToDelete}`

`-enableATRFeature -disableATRFeature -enableLBLMFeature -disableLBLMFeature`

`-requireLBLMFeature -setDuration {seconds`}

**참고:** 모든 ATRDiag 옵션은 대/소문자를 구분하지 않습니다.

## 옵션

`-dumpATR`

명령 프롬프트에 유효한 ATR(Authorization to Run)을 표시합니다(있는 경우). 유효한 ATR이 둘 이상인 경우 `-version/-product/-subProduct/-version`을 사용하여 덤프할 ATR을 제어합니다.

`-showAll`

레지스트리 콘텐츠를 열거하여 사용 가능한 ATR을 표시합니다(일부는 유효하지 않을 수 있음).

`-showVerbose`

레지스트리 콘텐츠를 열거하고 `-version/-product/-subProduct/-version`을 사용하여 제품별로 제공합니다.

`-product ["Tableau Desktop"]["Tableau Prep"]["Tableau Server"]`

기본값은 "Tableau Desktop"입니다. Server ATR을 표시하려면 "Tableau Server"를 지정해야 합니다.

예: `atrdiag -product "Tableau Server"`

![특성 세부 정보가 있는 명령 프롬프트 창입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/atrdiag_product_tableau_server.png)

`-subProduct {subProduct}`

기본값은 "Professional"입니다.

`-container`

컨테이너 모드이며 Tableau Server에만 해당합니다. `-product "Tableau Server"`를 지정해야 합니다.

`-serverDataPath`

컨테이너 모드에서 Server 데이터의 위치입니다. 기본값은 `"/var/opt/tableau/tableau_server/"`입니다.

`-version {version}`

기본값은 없습니다. 이 필드의 유효한 값은 "Tableau 2021.1"입니다.

`-setVersion {version}`

\-version에 대해 기본값을 유지합니다.

`-log [Trace][Debug][Info][Warn][Error][Fatal][Off]`

ATR 로그 정보를 표시합니다.

`-status`

ATR 기능 상태(사용 또는 사용 안 함) 및 라이선스 서버를 제공하고 ATR을 덤프합니다.

`-deleteAllATRs`

컴퓨터에 있는 모든 ATR을 제거합니다.

`-deleteInvalidATRs`

유효하지 않은 모든 ATR을 제거합니다.

`-deleteATR {atrIdToDelete}`

ID를 기준으로 ATR을 제거합니다.

`-enableATRFeature`

ATR 기능을 설정합니다. 관리자로 실행해야 합니다. Tableau Desktop에서만 사용 가능합니다.

`-disableATRFeature`

ATR 기능을 해제합니다. 관리자로 실행해야 합니다. Tableau Desktop에서만 사용 가능합니다.

`-enableLBLMFeature`

LBLM(로그인 기반 라이선스 관리)을 설정합니다. 관리자로 실행해야 합니다.

`-disableLBLMFeature`

LBLM(로그인 기반 라이선스 관리)을 해제합니다. 관리자로 실행해야 합니다.

`-requireLBLMFeature`

LBLM(로그인 기반 라이선스 관리) 기능을 필수로 설정합니다. 관리자로 실행해야 합니다.

`-setDuration {seconds}`

`ATRRequestedDurationSeconds`를 초 단위로 설정합니다. 관리자로 실행해야 합니다.

## 전역 옵션

`-h, --help`

선택 사항입니다.

명령 도움말을 보여 줍니다.