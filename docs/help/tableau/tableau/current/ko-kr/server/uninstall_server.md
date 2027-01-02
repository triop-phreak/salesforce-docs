---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da3e1c7dd62e18b3e3016df3c9088b3868777c238bcde8b270b1e6c06743ef52
title: Tableau Server 제거
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/uninstall_server.md
canonical_url: https://help.tableau.com/current/server/ko-kr/uninstall_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bdab89fee7a48a1909e91d39434aee9a83a4c141eba0b41818c6ddb7df024b7d
description: Uninstall a version of Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 제거

업그레이드하기 전에 Tableau를 제거하지 마십시오. 업그레이드에 대한 자세한 내용은 [Tableau Server 업그레이드(Windows)](https://help.tableau.com/current/server/ko-kr/sug_plan.htm)를 참조하십시오.

버전 2018.2부터 여러 버전의 Tableau Server를 동시에 설치한 상태로 유지할 수 있습니다. 이렇게 하면 기존 버전을 실행하면서 대부분의 업그레이드를 실행할 수 있으며 가동 중단 시간과 사용자에게 미치는 영향을 줄일 수 있습니다. 업그레이드한 후 이전 버전을 제거할 수 있습니다. 이렇게 하면 디스크 공간을 확보할 수 있지만 이전 버전을 제거하지 않아도 됩니다.

이 문서에서는 최신 버전으로 업그레이드한 후 이전 버전을 제거하는 방법에 대해 설명합니다.

## Tableau Server 설치 제거 및 완전히 제거

Windows 기반 Tableau Server는 다음과 같은 두 가지 주요 “설치 제거” 시나리오를 지원합니다.

- **Tableau Server 설치 제거**: 최신 버전의 Tableau Server로 _업그레이드한 후_ 이전 버전을 제거하여 디스크 공간을 확보할 수 있습니다. 계속해서 Tableau 제거와 관련된 정보를 읽어보십시오.
- **Tableau Server 제거:** 컴퓨터에서 Tableau Server를 완전히 제거하려는 경우 Tableau가 제공하는 스크립트를 사용하여 Tableau Server 및 모든 관련 파일을 제거할 수 있습니다. _이 단계는 모든 데이터와 서버 구성 요소를 제거하므로 컴퓨터를 이전 Tableau 상태로 재설정하려는 경우에만 수행해야 합니다._ 기술 지원에서 설치 문제 해결을 위해 이 단계를 권장하는 경우에도 이 단계를 수행해야 할 수 있습니다. Tableau를 제거하기 전에 데이터 백업을 만드는 것이 좋습니다. 백업 파일을 Tableau 설치와 관련이 없는 컴퓨터의 안전한 위치에 저장하십시오. 다른 버전을 먼저 제거하지 않고 Tableau Server를 완전히 제거합니다. 스크립트를 실행하면 컴퓨터에 있는 모든 기존 버전이 제거됩니다. 기존 버전을 이미 제거했고 Tableau를 완전히 제거하려는 경우 이를 위한 스크립트를 임시 위치에서 찾을 수 있습니다. 자세한 내용은 [컴퓨터에서 Tableau Server 제거](https://help.tableau.com/current/server/ko-kr/remove_tableau.htm)를 참조하십시오.

## Tableau Server 버전 제거

TSM 버전 간에 업그레이드하는 경우 업그레이드를 완료할 때까지 이전 버전을 유지해야 합니다. _나중에_ 제거할 수 있습니다.

업그레이드한 후 제어판을 사용하여 이전 버전의 Tableau Server를 제거합니다. 버전 2018.2부터 여러 버전의 Tableau Server를 동시에 설치한 상태로 유지할 수 있습니다. 모든 설치된 버전이 제어판에 표시되지만 한 버전만 실행됩니다. 일반적으로 업그레이드한 버전이 실행되지만 업그레이드 프로세스를 완료하지 않은 경우 이전 버전이 실행될 수 있습니다. 업그레이드를 완료한 후 이전 버전을 제거할 수 있습니다.

**중요:** 버전 2018.2부터 Tableau Server를 제거해도 데이터 백업이 만들어지지 않습니다. 최상의 방법은 Tableau를 업그레이드하거나 제거하기 전에 항상 데이터의 백업을 만드는 것입니다. 이렇게 하면 데이터를 다시 설치하고 복원하려는 경우 이러한 작업을 수행할 수 있습니다. 백업을 Tableau Server 설치와 관련이 없는 컴퓨터의 안전한 위치에 저장하십시오.

Tableau Server 버전을 제거하려면:

1. 제어판을 열고 프로그램 제거를 클릭한 다음 제거할 버전을 찾습니다.
    
    제거할 올바른 버전을 선택해야 합니다.
    
    - 이전 버전의 Tableau Server를 제거해도 실행 중인 버전은 영향을 받지 않으며 이러한 이전 버전에서 불필요한 파일만 제거됩니다.
    - 현재 실행 중인 버전을 제거하지 **마십시오**. 현재 실행 중인 버전의 Tableau Server를 제거하면 서버가 중지되고 서버 관련 파일 및 폴더가 제거되지만 일부 요소가 남을 수 있습니다. 설치 제거는 리포지토리 데이터의 백업을 만들지 않습니다.
2. Tableau Server 버전을 선택한 상태에서 제거를 클릭합니다.

## 이 섹션의 다른 문서