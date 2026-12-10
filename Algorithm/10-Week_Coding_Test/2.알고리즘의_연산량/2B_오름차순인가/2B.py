# ------------------------------------------------------------
# Sub    : 오름찬순인가?
# Date   : 2026-12-10
# Link   : https://www.acmicpc.net/problem/
# Level  :
# Tag    : Python, 알고리즘 연산량
# ------------------------------------------------------------

import os
import sys

if os.path.exists("./input_test.txt"):
    sys.stdin = open("./input_test.txt", "r", encoding="utf-8")  # noqa: SIM115

input = sys.stdin.readline
sys.setrecursionlimit(10**6)


# 📥 Input
def get_input_data() -> tuple:
    n = int(input())
    arr = list(map(int, input().split()))
    return (n, arr)


# ⚙️ Logic
def solution(data: tuple) -> str:
    n, data = data
    result = "YES"

    for i in range(0, n - 1):
        if data[i + 1] < data[i]:
            result = "NO"
            break

    return result


# 📤 Output
def print_result(result: str) -> None:
    print(result)


# 🚀 Run Program
if __name__ == "__main__":
    data = get_input_data()
    result = solution(data)
    print_result(result)
