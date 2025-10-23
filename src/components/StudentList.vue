<template>
  <div class="row">
    <div class="col-md-4 mb-3" v-for="student in students" :key="student.id">
      <StudentCard :student="student" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Student } from '../models/Student'
import StudentCard from './StudentCard.vue'

const students = ref([])

onMounted(() => {
  const storedStudents = JSON.parse(localStorage.getItem('students')) || []
  students.value = storedStudents.map(student => new Student(student.id, student.name, student.age, student.grade))
})
</script>
