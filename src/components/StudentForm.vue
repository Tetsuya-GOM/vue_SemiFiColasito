<template>
  <form @submit.prevent="submitForm">
    <div class="mb-3">
      <label for="name" class="form-label">Name</label>
      <input type="text" id="name" v-model="student.name" class="form-control" required>
    </div>
    <div class="mb-3">
      <label for="age" class="form-label">Age</label>
      <input type="number" id="age" v-model="student.age" class="form-control" required>
    </div>
    <div class="mb-3">
      <label for="grade" class="form-label">Grade</label>
      <input type="text" id="grade" v-model="student.grade" class="form-control" required>
    </div>
    <button type="submit" class="btn btn-success">Submit</button>
  </form>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Student } from '../models/Student'

const student = ref(new Student('', '', '', ''))
const router = useRouter()
const route = useRoute()

const submitForm = () => {
  const storedStudents = JSON.parse(localStorage.getItem('students')) || []

  if (route.params.id) {
    // Edit existing student
    const index = storedStudents.findIndex(s => s.id === route.params.id)
    storedStudents[index] = student.value
  } else {
    // Create new student
    student.value.id = Date.now()
    storedStudents.push(student.value)
  }

  localStorage.setItem('students', JSON.stringify(storedStudents))
  router.push('/')
}

if (route.params.id) {
  const storedStudents = JSON.parse(localStorage.getItem('students')) || []
  const studentToEdit = storedStudents.find(s => s.id === route.params.id)
  if (studentToEdit) student.value = { ...studentToEdit }
}
</script>
