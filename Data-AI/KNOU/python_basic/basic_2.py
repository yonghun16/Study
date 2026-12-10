# 시퀸스 언패킹
from abc import update_abstractmethods

rgb = (255, 0, 0)
r, g, b = rgb
print(r, g, b)  # 255 0 0


# 확장 언패킹
months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
]
first, second, *rest = months
print(first)  # January
print(second)  # February
print(
    rest
)  # ['March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']


# 중첩된 시퀸스 언패킹
data = [
    ("John", 25, "New York"),
    ("Alice", 30, "Los Angeles"),
    ("Bob", 22, "Chicago"),
]
for name, age, city in data:
    print(f"Name: {name}, Age: {age}, City: {city}")


# 람다 함수
#   람다 함수는 '익명 함수'라고도 불리며, 한 줄로 간단하게 함수를 정의할 수 있는 방법입니다.
#   문법형식
#     lambda 매개변수: 표현식

add_lambda = lambda x: x + 10
print(add_lambda(5))  # 15

employees = {"이지혜": 3000000, "김철수": 25000000, "박영희": 28000000}
adjusted_salaries = lambda salary: salary * 1.1
updated_salaries = {
    name: adjusted_salaries(salary) for name, salary in employees.items()
}
print(
    updated_salaries
)  # {'이지혜': 3300000.0, '김철수': 27500000.0, '박영희': 30800000.0}


# map함수
#  map함수는 반복 가능한(iterable) 객체의 각 요소에 대해 지정된 함수를 적용한 결과를 반환하는 함수입니다.

temperature_celsius = [0.0, 10.2, 20.5, 30.9, 40.1]
celsius_to_fahrenheit = lambda c: (c * 9 / 5) + 32
temperature_fahrenheit = list(map(celsius_to_fahrenheit, temperature_celsius))
print(temperature_fahrenheit)  # [32.0, 50.36, 68.9, 87.62, 104.18]

words = ["hello", "world", "python", "programming"]
uppercase_words = list(map(lambda word: word.upper(), words))
print(uppercase_words)  # ['HELLO', 'WORLD', 'PYTHON', 'PROGRAMMING']


# filter함수
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
even_numbers = list(filter(lambda x: x % 2 == 0, numbers))
print(even_numbers)  # [2, 4, 6, 8, 10]

# reduce함수

from functools import reduce

numbers = [1, 2, 3, 4, 5]
max_value = reduce(lambda x, y: x if x > y else y, numbers)
print(max_value)  # 5

# f-strings
name = "Alice"
age = 30
greeting = f"Hello, my name is {name} and I am {age} years old."
print(greeting)  # Hello, my name is Alice and I am 30 years old
