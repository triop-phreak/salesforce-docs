---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2e8b7f9762264c7d68695544cb1a13b349aa53f40afb4cc62cda09deb2c12b43
title: 제품 키 비활성화
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/license_deactivate.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/license_deactivate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73c59ed5f0e7de8a79e68a0ffa0dd17f38cc1f46365d1cb475b80907f6c15137
description: Deactivate a Tableau Server product key when needed.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 제품 키 비활성화

다음과 같이 제품 키를 비활성화해야 할 경우가 있습니다.

- 하드웨어 구성 변경
- 제품 키 변경
- 제품 키를 새 설치로 이동

## 시작하기 전에

올바른 제품 키를 제거했는지 확인하십시오. CLI에서 [tsm licenses list](https://help.tableau.com/current/server-linux/ko-kr/cli_licenses_tsm.htm#TSMLicenseList)를 실행하여 라이선스 세부 정보를 볼 수 있습니다.

1. 브라우저에서 TSM을 엽니다.
    
    https://<tsm-computer-name>:8850
2. **구성**을 클릭하고 라이선스를 클릭합니다.
    
    ![곧 만료되는 라이선스를 보여주는 라이선스 창입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/license_deactivate.png)
3. 비활성화하려는 제품 키를 선택한 다음 라이선스 비활성화를 클릭합니다.
4. 키가 비활성화되면 Tableau Server를 다시 시작합니다.
    
    **참고:** 다시 시작하기 전에 활성화된 다른 제품 키가 남아 있지 않으면 Tableau Server가 사용 가능한 상태로 다시 시작되지 않습니다. 이 경우 TSM에서 새 제품 키를 활성화할 때까지 Tableau Server를 사용할 수 없습니다.

1. 초기 노드(TSM이 설치된 노드)에서 관리자로 명령 프롬프트를 엽니다.
2. 다음 명령을 실행합니다.
    
    `tsm licenses deactivate --license-key <product-key>`
    
    `tsm restart`