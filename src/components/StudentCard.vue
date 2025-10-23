<template>
  <div class="card">
    <div class="card-body">
      <h5 class="card-title">{{ student.name }}</h5>
      <p class="card-text">Age: {{ student.age }} | Grade: {{ student.grade }}</p>
      <button @click="editStudent" class="btn btn-primary me-2">Edit</button>
      <button @click="deleteStudent" class="btn btn-danger">Delete</button>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  student: Object
})

const router = useRouter()

const editStudent = () => {
  router.push({ name: 'EditStudent', params: { id: props.student.id } })
}

const deleteStudent = () => {
  const storedStudents = JSON.parse(localStorage.getItem('students')) || []
  const updatedStudents = storedStudents.filter(student => student.id !== props.student.id)
  localStorage.setItem('students', JSON.stringify(updatedStudents))
}
</script>
