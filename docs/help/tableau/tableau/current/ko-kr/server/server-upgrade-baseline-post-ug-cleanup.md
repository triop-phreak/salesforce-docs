---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 798b2d371dfb57c631976b5b797fee9a69aee8b74bd116dd896283997780ef4d
title: 업그레이드 후 정리
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/current/server/ko-kr/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b6f16428bad46052e0d38b0904864cb0e05cc625152c25fc0ed716aa66a0f0de
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 업그레이드 후 정리

[Tableau Server 업그레이드 작동 방식](https://help.tableau.com/current/server/ko-kr/server-upgrade-how-upgrade-works.htm)에서 설명한 것처럼, Tableau Server 업그레이드 프로세스는 새 버전을 기존 버전과 동시에 설치합니다. 업그레이드가 완료되고 확인된 후 이전 버전의 Tableau Server를 제거하여 디스크 공간을 확보할 수 있습니다. 이것은 선택적인 단계입니다.

## 이전 버전 제거

Tableau Server 버전을 제거하려면:

1. 제어판을 열고 프로그램 제거를 클릭한 다음 제거할 버전을 찾습니다.
    
    제거할 올바른 버전을 선택해야 합니다.
    
    - 이전 버전의 Tableau Server를 제거해도 실행 중인 버전은 영향을 받지 않으며 이러한 이전 버전에서 불필요한 파일만 제거됩니다.
    - 현재 실행 중인 버전을 제거하지 **마십시오**. 현재 실행 중인 버전의 Tableau Server를 제거하면 서버가 중지되고 서버 관련 파일 및 폴더가 제거되지만 일부 요소가 남을 수 있습니다. 설치 제거는 리포지토리 데이터의 백업을 만들지 않습니다.
2. Tableau Server 버전을 선택한 상태에서 제거를 클릭합니다.

## `\packages` 디렉터리에서 'Tableau Server' 폴더 삭제

업그레이드한 후 \\packages 폴더에서 여러 버전의 Tableau Server 폴더를 볼 수 있습니다. 업그레이드가 성공적으로 완료되면 업그레이드한 이전 버전과 관련된 폴더를 삭제할 수 있습니다. 이러한 항목은 폴더 이름에서 버전 코드로 식별됩니다. 예를 들어 `scripts.<version_code>`입니다. 버전 코드에 대한 자세한 내용은 [서버 버전 보기](https://help.tableau.com/current/server/ko-kr/version_server_view.htm)를 참조하십시오.