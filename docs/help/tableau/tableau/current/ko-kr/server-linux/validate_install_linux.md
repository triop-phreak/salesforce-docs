---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c1c1aa44d6f832da64558f82c321417cebf53da5dd7e231503ba8301e209f8f8
title: 설치 유효성 검사
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/validate_install_linux.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/validate_install_linux.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d91a5b8e9519409e8f298228dbaf4789521ed96f838f8040763b648e2016d426
description: Validate a Tableau Server installation on Linux using the PostgreSQL driver.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 설치 유효성 검사

Tableau Server가 설치되어 올바르게 실행되고 있는지 확인하고, 기본 제공되는 관리 뷰를 검토하려면 PostgreSQL 드라이버를 설치해야 합니다.

## 필수 요건

이 항목의 절차를 계속 진행하기 전에 [Tableau Server 설치 및 구성](https://help.tableau.com/current/server-linux/ko-kr/install_config_top.htm)에 설명된 다음 필수 요건을 완료하십시오.

- [TSM 설치 및 초기화](https://help.tableau.com/current/server-linux/ko-kr/setup.htm)
- [Tableau Server 활성화 및 등록](https://help.tableau.com/current/server-linux/ko-kr/activate.htm)
- [초기 노드 설정 구성](https://help.tableau.com/current/server-linux/ko-kr/config_general.htm)
- [관리자 계정 추가](https://help.tableau.com/current/server-linux/ko-kr/startup.htm)

## PostgresSQL 드라이버 설치 및 설치 유효성 검사

설치 유효성을 검사하려면

1. [드라이버 다운로드 페이지](https://www.tableau.com/ko-kr/support/drivers)에서 PostgreSQL 드라이버를 다운로드합니다.
2. .jar 파일을 `/opt/tableau/tableau_driver/jdbc` 폴더에 복사합니다(수동으로 만들어야 할 수 있음).
3. TSM을 다시 시작합니다.
    
    `tsm restart`
4. 드라이버가 설치되었는지 확인하려면 Tableau Server에서 [관리 뷰](https://help.tableau.com/current/server-linux/ko-kr/adminview.htm) 로 이동합니다.