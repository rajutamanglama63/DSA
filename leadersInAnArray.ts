// Problem Statement:
// Given an array of integers arr, find all the leaders in the array.  
// An element is defined as a leader if it is greater than or equal to all the elements to its right side.   
// Note: The rightmost element of the array is always a leader because there are no elements to its right.
// Example:
// Input: arr = [16, 17, 4, 3, 5, 2]
// Output: [17, 5, 2]
// Explanation:
// 2 is a leader because it is the rightmost element.
// 5 is a leader because it is greater than all elements to its right (2).
// 3 is not a leader (it is smaller than 5 and 2).
// 4 is not a leader (smaller than 5 and 2).
// 17 is a leader because it is greater than all elements to its right (4, 3, 5, 2).
// 16 is not a leader (smaller than 17).

const leadersInAnArray = (arr: Number[]): Number[] => {
    let result_arr: Number[] = [];

    // An empty array has no leaders
    if (arr.length === 0) {
        return result_arr;
    };

    // The rightmost element is always a leader
    let current_leader = arr[arr.length - 1];
    result_arr.push(current_leader);

    // let current_leader = arr[arr.length - 1];
    // console.log("curr_leader: ", current_leader)

    let start = arr.length - 2;
    console.log("start: ", start)
    let end = 0;

    while (start >= end) {
        if (arr[start] >= current_leader) {
            result_arr.push(arr[start]);
            current_leader = arr[start];
        }
        start--;
    }


    result_arr.reverse();
    return result_arr;
};

console.log(leadersInAnArray([16, 17, 4, 3, 5, 2]));