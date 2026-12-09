# 도토리 키재기

import os
import sys

if os.path.exists("./input_test.txt"):
    sys.stdin = open("./input_test.txt", "r", encoding="utf-8")  # noqa: SIM115

input = sys.stdin.readline
sys.setrecursionlimit(10**6)


# 📥 Input
def get_input_data() -> tuple:
    """표준 입력에서 문제 데이터를 읽어 파싱한다.

    입력은 다음 순서로 주어진다.
        1. n: 도토리의 개수
        2. heights: 각 도토리의 키 (n개, 공백 구분)
        3. months: 각 도토리의 기재 월 (n개, 공백 구분, heights와 인덱스 대응)
        4. m: 조회할 월

    Returns:
        tuple: (n, heights, months, m)
    """
    n = int(input())
    heights = [int(w) for w in input().split()]
    months = [int(w) for w in input().split()]
    m = int(input())
    return (n, heights, months, m)


# ⚙️ Logic
def solution(data: tuple) -> int:
    """월 m에 기재된 도토리의 키를 찾는다.

    같은 월이 여러 번 나오면 마지막으로 일치한 값을 사용한다.
    일치하는 월이 없으면 -1을 반환한다.

    Args:
        data (tuple): get_input_data()가 반환한 (n, heights, months, m)

    Returns:
        int: 월 m에 해당하는 도토리의 키, 없으면 -1
    """
    n, heights, months, m = data
    maxheight = -1

    for i in range(n):
        if m == months[i]:
            maxheight = heights[i]

    return maxheight


# 📤 Output
def print_result(result: int) -> None:
    """결과를 표준 출력에 한 줄로 출력한다.

    Args:
        result (int): 출력할 값
    """
    print(result)


# 🚀 Run Program
if __name__ == "__main__":
    data = get_input_data()
    result = solution(data)
    print_result(result)
