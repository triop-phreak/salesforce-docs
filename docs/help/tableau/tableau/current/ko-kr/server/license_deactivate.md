---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ec5a1a74d73bbdce75d0dbc9a6a78b44d15315f2b6fa664bfd507fa462b40e2
title: 제품 키 비활성화
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/license_deactivate.md
canonical_url: https://help.tableau.com/current/server/ko-kr/license_deactivate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b0a500a7d6de09026e50d5db51aa71802449a3821a9591005366936189e19114
description: Deactivate a Tableau Server product key when needed.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 제품 키 비활성화

다음과 같이 제품 키를 비활성화해야 할 경우가 있습니다.

- 하드웨어 구성 변경
- 제품 키 변경
- 제품 키를 새 설치로 이동

## 시작하기 전에

올바른 제품 키를 제거했는지 확인하십시오. CLI에서 [tsm licenses list](https://help.tableau.com/current/server/ko-kr/cli_licenses_tsm.htm#TSMLicenseList)를 실행하여 라이선스 세부 정보를 볼 수 있습니다.

1. Tableau Server를 실행 중인 컴퓨터가 정방향 프록시를 통해 인터넷에 연결하도록 구성된 경우 계속하기 전에 [정방향 프록시에서 제품 키 작업 구성](https://help.tableau.com/current/server/ko-kr/activate_proxy.htm) 항목의 절차를 따릅니다.
2. 브라우저에서 TSM을 엽니다.
    
    https://<tsm-computer-name>:8850
3. **구성**을 클릭하고 라이선스를 클릭합니다.
    
    ![곧 만료되는 라이선스를 보여주는 라이선스 창입니다.](/tableau/current/ko-kr/server/ko-kr/Img/license_deactivate.png)
4. 비활성화하려는 제품 키를 선택한 다음 라이선스 비활성화를 클릭합니다.
5. 키가 비활성화되면 Tableau Server를 다시 시작합니다.
    
    **참고:** 다시 시작하기 전에 활성화된 다른 제품 키가 남아 있지 않으면 Tableau Server가 사용 가능한 상태로 다시 시작되지 않습니다. 이 경우 TSM에서 새 제품 키를 활성화할 때까지 Tableau Server를 사용할 수 없습니다.

1. 초기 노드(TSM이 설치된 노드)에서 관리자로 명령 프롬프트를 엽니다.
2. 다음 명령을 실행합니다.
    
    `tsm licenses deactivate --license-key <product-key>`
    
    `tsm restart`