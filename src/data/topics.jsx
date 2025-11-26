import React from 'react';
import { BookOpen, Layers, Search, GitMerge, Calculator, List, ArrowRightLeft, Hash, Repeat, Binary, Zap, Divide, TrendingUp, Move, Maximize } from 'lucide-react';

export const MODULES = [
    {
        id: 'foundation-module',
        title: 'Foundation',
        topics: [
            {
                id: 'complexity',
                title: 'Introduction',
                icon: <TrendingUp className="w-5 h-5" />,
                type: 'static',
                content: {
                    title: 'Mastering the DSA Cycle',
                    description: "Why do we forget DSA? Because we memorize code instead of visualizing patterns. This tool is designed to build mental models.",
                    cheatSheet: `// Master Theorem
// T(n) = aT(n/b) + f(n)`,
                    points: [
                        "Visual Learning: See how data moves.",
                        "Pattern Recognition: Don't memorize solutions, recognize patterns.",
                        "Spaced Repetition: Revisit these visualizations periodically."
                    ]
                }
            },
            {
                id: 'recursion',
                title: 'Recursion',
                icon: <Repeat className="w-5 h-5" />,
                type: 'visualizer',
                complexity: { time: 'Depends', space: 'O(d) Stack Depth' },
                description: 'A function calling itself to solve smaller instances of the same problem.',
                cheatSheet: `// Template
void solve(n) {
    if (base_case) return;
    solve(n-1);
}`,
                theory: {
                    introduction: `Recursion is a method where the solution to a problem depends on solutions to smaller instances of the same problem. It involves a base case (to stop) and a recursive step.`,
                    whyItMatters: `Essential for Tree/Graph traversals, Divide & Conquer algorithms (Merge Sort), and Dynamic Programming.`,
                    complexityAnalysis: {
                        time: [{ case: 'General', value: 'O(branches^depth)', note: 'Exponential for naive recursion' }],
                        space: 'O(depth) - Call Stack'
                    },
                    approaches: [
                        { name: 'Base Case', description: 'The condition to stop recursion (e.g., n=0).' },
                        { name: 'Recursive Step', description: 'Calling the function with a smaller input.' }
                    ]
                },
                leetcode: [{ id: 509, title: 'Fibonacci Number', difficulty: 'Easy' }],
                code: {
                    java: `public int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}`,
                    python: `def factorial(n):
    if n <= 1: return 1
    return n * factorial(n - 1)`
                }
            },
            {
                id: 'hashing',
                title: 'Hashing Fundamentals',
                icon: <Hash className="w-5 h-5" />,
                type: 'visualizer',
                complexity: { time: 'O(1) Avg', space: 'O(n)' },
                description: 'Mapping data of arbitrary size to fixed-size values for fast access.',
                cheatSheet: `// Map Usage
map.put(key, map.getOrDefault(key, 0) + 1);`,
                theory: {
                    introduction: `Hashing uses a hash function to map keys to indices in a hash table. It allows for O(1) average time complexity for insertion, deletion, and lookup.`,
                    whyItMatters: `Used in HashMaps, Sets, Caching, and Database Indexing. Understanding collisions (Chaining vs Open Addressing) is key.`,
                    complexityAnalysis: {
                        time: [{ case: 'Average', value: 'O(1)', note: 'With good hash function' }, { case: 'Worst', value: 'O(n)', note: 'Many collisions' }],
                        space: 'O(n)'
                    },
                    approaches: [
                        { name: 'Chaining', description: 'Use a linked list for each bucket to store colliding keys.' },
                        { name: 'Open Addressing', description: 'Find another empty slot (Linear Probing).' }
                    ]
                },
                leetcode: [{ id: 1, title: 'Two Sum', difficulty: 'Easy' }],
                code: {
                    java: `// HashMap Usage
Map<String, Integer> map = new HashMap<>();
map.put("Alice", 25);
if (map.containsKey("Alice")) {
    System.out.println(map.get("Alice"));
}`,
                    python: `# Dictionary Usage
my_dict = {"Alice": 25}
if "Alice" in my_dict:
    print(my_dict["Alice"])`
                }
            }
        ]
    },
    {
        id: 'maths-module',
        title: 'Mathematics',
        topics: [
            {
                id: 'maths-count-digits',
                title: 'Count Digits',
                icon: <Hash className="w-5 h-5" />,
                type: 'visualizer',
                complexity: { time: 'O(log₁₀ n)', space: 'O(1)' },
                description: 'Count the number of digits in a given integer.',
                cheatSheet: `// Quickest way to count digits
int count = (int)Math.log10(n) + 1;`,
                theory: {
                    introduction: `Counting digits is a fundamental operation. It involves repeatedly dividing the number by 10 until it becomes 0. The number of divisions performed is the count of digits.`,
                    whyItMatters: `This logic is the basis for many number manipulation problems like reversing a number, checking for palindromes, or extracting specific digits.`,
                    complexityAnalysis: {
                        time: [{ case: 'All Cases', value: 'O(log₁₀ n)', note: 'Number of digits' }],
                        space: 'O(1)'
                    },
                    approaches: [
                        { name: 'Iterative', description: 'Loop while n > 0, divide by 10, increment count.' },
                        { name: 'String Conversion', description: 'Convert to string and take length. O(n) space.' },
                        { name: 'Logarithmic', description: 'floor(log10(n) + 1). O(1) time/space.' }
                    ]
                },
                leetcode: [{ id: 258, title: 'Add Digits', difficulty: 'Easy' }],
                code: {
                    java: `public int countDigits(int n) {
    if (n == 0) return 1;
    int count = 0;
    while (n > 0) {
        n = n / 10;
        count++;
    }
    return count;
}`,
                    python: `def count_digits(n):
    if n == 0: return 1
    count = 0
    while n > 0:
        n //= 10
        count += 1
    return count`
                }
            },
            {
                id: 'maths-reverse-number',
                title: 'Reverse Number',
                icon: <Repeat className="w-5 h-5" />,
                type: 'visualizer',
                complexity: { time: 'O(log₁₀ n)', space: 'O(1)' },
                description: 'Reverse the digits of a given integer.',
                cheatSheet: `// Formula to append digit
rev = rev * 10 + digit;`,
                theory: {
                    introduction: `Reversing a number involves extracting the last digit and appending it to a new number. We use the modulo operator (%) to get the last digit and division (/) to remove it.`,
                    whyItMatters: `Used in palindrome checks and various digital logic problems. Handling overflow is a key aspect of this problem in languages like Java/C++.`,
                    complexityAnalysis: {
                        time: [{ case: 'All Cases', value: 'O(log₁₀ n)', note: 'Proportional to digits' }],
                        space: 'O(1)'
                    },
                    approaches: [
                        { name: 'Arithmetic', description: 'rev = rev * 10 + (n % 10)' }
                    ]
                },
                leetcode: [{ id: 7, title: 'Reverse Integer', difficulty: 'Medium' }],
                code: {
                    java: `public int reverse(int x) {
    long rev = 0;
    while (x != 0) {
        rev = rev * 10 + x % 10;
        x /= 10;
    }
    if (rev > Integer.MAX_VALUE || rev < Integer.MIN_VALUE) return 0;
    return (int) rev;
}`,
                    python: `def reverse(x):
    sign = -1 if x < 0 else 1
    x = abs(x)
    rev = 0
    while x > 0:
        rev = rev * 10 + x % 10
        x //= 10
    return sign * rev`
                }
            },
            {
                id: 'maths-palindrome',
                title: 'Palindrome Number',
                icon: <ArrowRightLeft className="w-5 h-5" />,
                type: 'visualizer',
                complexity: { time: 'O(log₁₀ n)', space: 'O(1)' },
                description: 'Check if a number reads the same backward as forward.',
                cheatSheet: `// Compare half reversed number
// x == revertedNumber || x == revertedNumber / 10`,
                theory: {
                    introduction: `A palindrome number remains the same when its digits are reversed. For example, 121 is a palindrome, but 123 is not.`,
                    whyItMatters: `Palindrome checks are common in string and number manipulation interviews. It tests your ability to reverse a number or compare pointers.`,
                    complexityAnalysis: {
                        time: [{ case: 'All Cases', value: 'O(log₁₀ n)', note: 'Reversing half/full number' }],
                        space: 'O(1)'
                    },
                    approaches: [
                        { name: 'Revert Half', description: 'Revert the second half of the number and compare with the first half to avoid overflow.' }
                    ]
                },
                leetcode: [{ id: 9, title: 'Palindrome Number', difficulty: 'Easy' }],
                code: {
                    java: `public boolean isPalindrome(int x) {
    if (x < 0 || (x % 10 == 0 && x != 0)) return false;
    int revertedNumber = 0;
    while (x > revertedNumber) {
        revertedNumber = revertedNumber * 10 + x % 10;
        x /= 10;
    }
    return x == revertedNumber || x == revertedNumber / 10;
}`,
                    python: `def is_palindrome(x):
    if x < 0: return False
    original = x
    rev = 0
    while x > 0:
        rev = rev * 10 + x % 10
        x //= 10
    return original == rev`
                }
            }
        ]
    },

    {
        id: 'arrays-strings-module',
        title: 'Arrays & Strings',
        topics: [
            {
                id: 'arrays-intro',
                title: 'Introduction to Arrays',
                icon: <List className="w-5 h-5" />,
                type: 'visualizer',
                complexity: { time: 'O(1) Access', space: 'O(n)' },
                description: 'Understanding static Arrays and dynamic ArrayLists.',
                cheatSheet: `// Array vs ArrayList
// Array: Fixed size, fast.
// ArrayList: Dynamic, easy to use.`,
                theory: {
                    introduction: `An Array is a collection of items stored at contiguous memory locations. The idea is to store multiple items of the same type together.`,
                    whyItMatters: `Arrays allow random access to elements in O(1) time using the index. They are the simplest data structure and are used to implement other structures like Heaps, HashTables, and Matrices.`,
                    complexityAnalysis: {
                        time: [
                            { case: 'Access', value: 'O(1)', note: 'Direct memory addressing' },
                            { case: 'Search', value: 'O(n)', note: 'Linear scan (unsorted)' },
                            { case: 'Insert/Delete', value: 'O(n)', note: 'Shifting elements required' }
                        ],
                        space: 'O(n) - Contiguous block'
                    },
                    approaches: [
                        {
                            name: 'Static Array',
                            description: 'Fixed size. Cannot grow or shrink. Fast and memory efficient.'
                        },
                        {
                            name: 'Dynamic Array (ArrayList)',
                            description: 'Resizes automatically. When full, it creates a new larger array and copies elements. Amortized O(1) insertion.'
                        }
                    ]
                },
                leetcode: [
                    { id: 1, title: 'Two Sum', difficulty: 'Easy' },
                    { id: 121, title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy' },
                    { id: 217, title: 'Contains Duplicate', difficulty: 'Easy' }
                ],
                code: {
                    java: `// 1. Static Array
int[] arr = new int[5]; // Size 5
arr[0] = 10;
// int[] arr = {10, 20, 30}; // Initialization

// 2. Dynamic Array (ArrayList)
import java.util.ArrayList;

public void arrayListExample() {
    ArrayList<Integer> list = new ArrayList<>();
    
    // Add - O(1) amortized
    list.add(10); 
    list.add(20);
    
    // Access - O(1)
    int val = list.get(0); 
    
    // Remove - O(n)
    list.remove(0); 
    
    // Size
    int size = list.size();
    
    // Iteration
    for(int x : list) {
        System.out.print(x + " ");
    }
}`,
                    python: ` # 1. List (Dynamic Array in Python)
arr = [10, 20, 30]

# Add - O(1) amortized
arr.append(40)

# Access - O(1)
val = arr[0]

# Remove - O(n)
arr.pop(0) # Removes index 0
arr.remove(20) # Removes first occurrence of 20

# Size
size = len(arr)

# Iteration
for x in arr:
    print(x)`
                }
            },
            {
                id: 'two-pointers',
                title: 'Two Pointers',
                icon: <Move className="w-5 h-5" />,
                type: 'visualizer',
                complexity: { time: 'O(n)', space: 'O(1)' },
                description: 'Using two indices to traverse the array, often to find pairs or reverse.',
                cheatSheet: `// Two Sum Sorted
while(l < r) {
    sum = arr[l] + arr[r];
    if(sum == target) return true;
    else if(sum < target) l++;
    else r--;
}`,
                theory: {
                    introduction: `The Two Pointers technique involves using two indices (pointers) to traverse the data structure. Common patterns include one pointer at each end moving inwards, or both moving in the same direction at different speeds.`,
                    whyItMatters: `Optimizes O(n²) nested loop solutions to O(n) for sorted arrays or specific problems like finding pairs with a target sum.`,
                    complexityAnalysis: {
                        time: [{ case: 'Sorted Array', value: 'O(n)', note: 'Single pass' }],
                        space: 'O(1)'
                    },
                    approaches: [
                        { name: 'Opposite Direction', description: 'Left starts at 0, Right at n-1. Move based on condition (e.g., Two Sum II).' },
                        { name: 'Same Direction', description: 'Fast and Slow pointers (e.g., Remove Duplicates, Cycle Detection).' }
                    ]
                },
                leetcode: [
                    { id: 167, title: 'Two Sum II - Input Array Is Sorted', difficulty: 'Medium' },
                    { id: 125, title: 'Valid Palindrome', difficulty: 'Easy' },
                    { id: 11, title: 'Container With Most Water', difficulty: 'Medium' }
                ],
                code: {
                    java: `public int[] twoSum(int[] numbers, int target) {
    int left = 0, right = numbers.length - 1;
    while (left < right) {
        int sum = numbers[left] + numbers[right];
        if (sum == target) return new int[]{left + 1, right + 1};
        else if (sum < target) left++;
        else right--;
    }
    return new int[]{-1, -1};
}`,
                    python: `def twoSum(numbers, target):
    left, right = 0, len(numbers) - 1
    while left < right:
        current_sum = numbers[left] + numbers[right]
        if current_sum == target:
            return [left + 1, right + 1]
        elif current_sum < target:
            left += 1
        else:
            right -= 1
    return [-1, -1]`
                }
            },
            {
                id: 'sliding-window',
                title: 'Sliding Window',
                icon: <Maximize className="w-5 h-5" />,
                type: 'visualizer',
                complexity: { time: 'O(n)', space: 'O(1)' },
                description: 'Maintaining a window of elements to solve subarray problems efficiently.',
                cheatSheet: `// Template
while(right < n) {
    add(arr[right]);
    while(invalid) remove(arr[left++]);
    ans = max(ans, right - left + 1);
    right++;
}`,
                theory: {
                    introduction: `Sliding Window involves maintaining a subset of elements (window) that moves across the data structure. It avoids re-calculating the entire window for each step.`,
                    whyItMatters: `Reduces O(n*k) or O(n²) complexity to O(n) for subarray problems (e.g., Max Sum Subarray of size K).`,
                    complexityAnalysis: {
                        time: [{ case: 'Linear Scan', value: 'O(n)', note: 'Each element added/removed once' }],
                        space: 'O(1) or O(k)'
                    },
                    approaches: [
                        { name: 'Fixed Size', description: 'Window size k is constant. Slide one step at a time.' },
                        { name: 'Variable Size', description: 'Expand right, shrink left to satisfy a condition (e.g., Longest Substring).' }
                    ]
                },
                leetcode: [
                    { id: 3, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium' },
                    { id: 209, title: 'Minimum Size Subarray Sum', difficulty: 'Medium' },
                    { id: 643, title: 'Maximum Average Subarray I', difficulty: 'Easy' }
                ],
                code: {
                    java: `public int minSubArrayLen(int target, int[] nums) {
    int left = 0, sum = 0, minLen = Integer.MAX_VALUE;
    for (int right = 0; right < nums.length; right++) {
        sum += nums[right];
        while (sum >= target) {
            minLen = Math.min(minLen, right - left + 1);
            sum -= nums[left++];
        }
    }
    return minLen == Integer.MAX_VALUE ? 0 : minLen;
}`,
                    python: `def minSubArrayLen(target, nums):
    left = 0
    total = 0
    min_len = float('inf')
    for right in range(len(nums)):
        total += nums[right]
        while total >= target:
            min_len = min(min_len, right - left + 1)
            total -= nums[left]
            left += 1
    return 0 if min_len == float('inf') else min_len`
                }
            },
            {
                id: 'prefix-sum',
                title: 'Prefix Sum',
                icon: <Calculator className="w-5 h-5" />,
                type: 'visualizer',
                complexity: { time: 'O(n)', space: 'O(n)' },
                description: 'Pre-calculating sums to answer range queries in O(1).',
                cheatSheet: `// Range Sum [L, R]
sum = P[R] - P[L-1];`,
                theory: {
                    introduction: `Prefix Sum is an array where the element at index i stores the sum of the original array from index 0 to i.`,
                    whyItMatters: `Allows calculating the sum of any subarray [L, R] in O(1) time using the formula: Sum(L, R) = P[R] - P[L-1].`,
                    complexityAnalysis: {
                        time: [{ case: 'Build', value: 'O(n)', note: 'One pass' }, { case: 'Query', value: 'O(1)', note: 'Constant time' }],
                        space: 'O(n)'
                    },
                    approaches: [
                        { name: '1D Prefix Sum', description: 'P[i] = P[i-1] + arr[i].' },
                        { name: '2D Prefix Sum', description: 'Used for sub-matrix sums.' }
                    ]
                },
                leetcode: [
                    { id: 303, title: 'Range Sum Query - Immutable', difficulty: 'Easy' },
                    { id: 560, title: 'Subarray Sum Equals K', difficulty: 'Medium' }
                ],
                code: {
                    java: `public int[] runningSum(int[] nums) {
    for (int i = 1; i < nums.length; i++) {
        nums[i] += nums[i - 1];
    }
    return nums;
}`,
                    python: `def runningSum(nums):
    for i in range(1, len(nums)):
        nums[i] += nums[i-1]
    return nums`
                }
            }
        ]
    },
    {
        id: 'sorting-module',
        title: 'Sorting Algorithms',
        topics: [
            {
                id: 'bubble-sort',
                title: 'Bubble Sort',
                icon: <Layers className="w-5 h-5" />,
                type: 'visualizer',
                complexity: { time: 'O(n²)', space: 'O(1)' },
                description: 'Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.',
                cheatSheet: `// Swap logic
temp = arr[j];
arr[j] = arr[j+1];
arr[j+1] = temp;`,
                theory: {
                    introduction: `Bubble Sort is one of the simplest sorting algorithms. It works by repeatedly stepping through the list, comparing adjacent elements, and swapping them if they are in the wrong order. The pass through the list is repeated until the list is sorted.`,
                    whyItMatters: `While not suitable for large datasets due to its O(n²) complexity, Bubble Sort is fundamental for understanding algorithmic thinking, nested loops, and the concept of "in-place" sorting. It's also useful for detecting if a list is already sorted (optimized version).`,
                    complexityAnalysis: {
                        time: [
                            { case: 'Best Case', value: 'O(n)', note: 'When array is already sorted (with flag optimization)' },
                            { case: 'Average Case', value: 'O(n²)', note: 'Random order' },
                            { case: 'Worst Case', value: 'O(n²)', note: 'Reverse sorted' }
                        ],
                        space: 'O(1) - In-place sorting algorithm'
                    },
                    approaches: [
                        {
                            name: 'Standard Approach',
                            description: 'Compare every pair of adjacent elements in nested loops. Even if the array becomes sorted midway, it continues to run blindly.'
                        },
                        {
                            name: 'Optimized Approach',
                            description: 'Use a `swapped` flag. If no elements were swapped during a pass, the array is already sorted, and we can break early. This gives O(n) best-case time complexity.'
                        }
                    ]
                },
                leetcode: [
                    { id: 912, title: 'Sort an Array', difficulty: 'Medium' },
                    { id: 75, title: 'Sort Colors', difficulty: 'Medium' }
                ],
                code: {
                    java: `public void bubbleSort(int[] arr) {
    boolean swapped;
    for (int i = 0; i < arr.length - 1; i++) {
        swapped = false;
        for (int j = 0; j < arr.length - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                // swap arr[j] and arr[j+1]
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = true;
            }
        }
        // Optimization: If no two elements were swapped by inner loop, then break
        if (!swapped) break;
    }
}`,
                    python: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        swapped = False
        for j in range(0, n-i-1):
            if arr[j] > arr[j+1]:
                arr[j], arr[j+1] = arr[j+1], arr[j]
                swapped = True
        # Optimization
        if not swapped:
            break`
                }
            }
        ]
    },
    {
        id: 'searching-module',
        title: 'Searching Algorithms',
        topics: [
            {
                id: 'linear-search',
                title: 'Linear Search',
                icon: <ArrowRightLeft className="w-5 h-5" />,
                type: 'visualizer',
                complexity: { time: 'O(n)', space: 'O(1)' },
                description: 'Sequentially checks each element of the list until a match is found or the whole list has been searched.',
                cheatSheet: `// Simple scan
for(x : arr) if(x == target) return true;`,
                theory: {
                    introduction: `Linear Search is the simplest searching algorithm. It starts at the beginning of a list and checks every element one by one until the target is found or the end of the list is reached.`,
                    whyItMatters: `It works on unsorted data, which is its main advantage over Binary Search. It's also the method used by built-in functions like \`indexOf\` or \`contains\` in many languages when the data structure isn't optimized for search.`,
                    complexityAnalysis: {
                        time: [
                            { case: 'Best Case', value: 'O(1)', note: 'Target is the first element' },
                            { case: 'Average Case', value: 'O(n)', note: 'Target is somewhere in middle' },
                            { case: 'Worst Case', value: 'O(n)', note: 'Target is last or not present' }
                        ],
                        space: 'O(1) - Iterative approach'
                    },
                    approaches: [
                        {
                            name: 'Iterative Scan',
                            description: 'Loop through the array from index 0 to n-1. If arr[i] == target, return i.'
                        }
                    ]
                },
                leetcode: [
                    { id: 1295, title: 'Find Numbers with Even Number of Digits', difficulty: 'Easy' },
                    { id: 1672, title: 'Richest Customer Wealth', difficulty: 'Easy' }
                ],
                code: {
                    java: `public int linearSearch(int[] arr, int target) {
    for (int i = 0; i < arr.length; i++) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}`,
                    python: `def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1`
                }
            },
            {
                id: 'binary-search',
                title: 'Binary Search',
                icon: <Search className="w-5 h-5" />,
                type: 'visualizer',
                complexity: { time: 'O(log n)', space: 'O(1)' },
                description: 'Search a sorted array by repeatedly dividing the search interval in half.',
                cheatSheet: `// Mid calculation
mid = left + (right - left) / 2; // Avoids overflow`,
                theory: {
                    introduction: `Binary Search is an efficient algorithm for finding an item from a sorted list of items. It works by repeatedly dividing in half the portion of the list that could contain the item, until you've narrowed down the possible locations to just one.`,
                    whyItMatters: `It reduces the search space exponentially. For 1 million elements, Linear Search takes 1 million steps (worst case), while Binary Search takes only ~20 steps. It is the basis for many complex algorithms and database indexing.`,
                    complexityAnalysis: {
                        time: [
                            { case: 'Best Case', value: 'O(1)', note: 'Target is at the middle' },
                            { case: 'Average Case', value: 'O(log n)', note: 'Halving the search space' },
                            { case: 'Worst Case', value: 'O(log n)', note: 'Target not found or at ends' }
                        ],
                        space: 'O(1) - Iterative approach'
                    },
                    approaches: [
                        {
                            name: 'Iterative',
                            description: 'Uses a while loop to narrow the range. Preferred in production to avoid stack overflow risks.'
                        },
                        {
                            name: 'Recursive',
                            description: 'Uses function calls to divide the problem. Elegant but uses O(log n) stack space.'
                        }
                    ]
                },
                leetcode: [
                    { id: 704, title: 'Binary Search', difficulty: 'Easy' },
                    { id: 35, title: 'Search Insert Position', difficulty: 'Easy' },
                    { id: 33, title: 'Search in Rotated Sorted Array', difficulty: 'Medium' }
                ],
                code: {
                    java: `public int binarySearch(int[] arr, int target) {
    int left = 0, right = arr.length - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2; // Prevent overflow
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`,
                    python: `def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1`
                }
            }
        ]
    },
    {
        id: 'ds-module',
        title: 'Data Structures',
        topics: [
            {
                id: 'linked-list',
                title: 'Linked List',
                icon: <GitMerge className="w-5 h-5" />,
                type: 'visualizer',
                complexity: { time: 'O(1) Insert/Del', space: 'O(n)' },
                description: 'A linear data structure where elements are not stored at contiguous memory locations.',
                cheatSheet: `// Traversal
while(curr != null) {
    print(curr.val);
    curr = curr.next;
}`,
                theory: {
                    introduction: `A Linked List is a linear data structure where elements are not stored at contiguous memory locations. The elements are linked using pointers as shown in the visualization. Each node consists of the data and a reference (link) to the next node.`,
                    whyItMatters: `Unlike arrays, linked lists allow dynamic memory allocation and efficient insertion/deletion (O(1)) if you have the pointer. They are the building blocks for Stacks, Queues, Graphs, and HashMaps (chaining).`,
                    complexityAnalysis: {
                        time: [
                            { case: 'Access', value: 'O(n)', note: 'Must traverse from head' },
                            { case: 'Insert/Delete (at head)', value: 'O(1)', note: 'Just update pointers' },
                            { case: 'Insert/Delete (at end)', value: 'O(n)', note: 'Unless you have a tail pointer' }
                        ],
                        space: 'O(n) - Storing data + pointers'
                    },
                    approaches: [
                        {
                            name: 'Singly Linked List',
                            description: 'Each node points to the next. Traversal is one-way.'
                        },
                        {
                            name: 'Doubly Linked List',
                            description: 'Each node has `next` and `prev` pointers. Allows two-way traversal but uses more memory.'
                        }
                    ]
                },
                leetcode: [
                    { id: 206, title: 'Reverse Linked List', difficulty: 'Easy' },
                    { id: 141, title: 'Linked List Cycle', difficulty: 'Easy' },
                    { id: 19, title: 'Remove Nth Node From End', difficulty: 'Medium' }
                ],
                code: {
                    java: `class ListNode {
    int val;
    ListNode next;
    ListNode(int x) { val = x; }
}

public void append(ListNode head, int val) {
    ListNode current = head;
    while (current.next != null) {
        current = current.next;
    }
    current.next = new ListNode(val);
}`,
                    python: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def append(head, val):
    curr = head
    while curr.next:
        curr = curr.next
    curr.next = ListNode(val)`
                }
            }
        ]
    }
];
